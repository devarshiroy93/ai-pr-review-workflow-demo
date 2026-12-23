import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const runGit = (args: string[]): string => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
const safeRead = (file: string): string => existsSync(file) ? readFileSync(file, 'utf8') : '(file not found)';

function changedFiles(): string[] {
  const base = process.env.GITHUB_BASE_SHA;
  let output: string;
  if (base) {
    output = runGit(['diff', '--name-only', `${base}...HEAD`]);
  } else {
    try {
      output = runGit(['diff', '--name-only', 'HEAD^', 'HEAD']);
    } catch {
      output = runGit(['ls-files']);
    }
  }
  return output.split(/\r?\n/).filter(Boolean);
}

function surroundingCode(file: string): string {
  const contents = safeRead(join(root, file));
  return contents.split(/\r?\n/).slice(0, 160).map((line, i) => `${i + 1}: ${line}`).join('\n');
}

const files = changedFiles();
const related = new Set<string>();
for (const file of files) {
  if (file === 'src/api/users.ts') ['src/services/user-service.ts', 'src/db/users.ts'].forEach((f) => related.add(f));
}
const diffBase = process.env.GITHUB_BASE_SHA;
let diff: string;
if (diffBase) {
  diff = runGit(['diff', `${diffBase}...HEAD`]);
} else {
  try {
    diff = runGit(['show', '--format=', 'HEAD']);
  } catch {
    diff = '(No commit diff is available; review the checked-out working tree.)';
  }
}
const sections = [
  '# Pull Request Context',
  '## Changed files\n' + files.join('\n'),
  '## Diff\n```diff\n' + diff + '\n```',
  '## Repository rules\n' + safeRead(join(root, 'config', 'review-rules.md')),
  '## Surrounding and related code\n' + [...new Set([...files, ...related])].map((f) => `### ${f}\n\`\`\`typescript\n${surroundingCode(f)}\n\`\`\``).join('\n'),
];
console.log(sections.join('\n\n'));
