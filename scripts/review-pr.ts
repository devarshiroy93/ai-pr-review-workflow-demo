import { readFileSync } from 'node:fs';

type Severity = 'critical' | 'high' | 'medium' | 'low';
type Category = 'security' | 'logic' | 'architecture' | 'reliability' | 'testing' | 'maintainability';
interface Finding { file: string; line: number; severity: Severity; category: Category; message: string; suggestion: string; }
interface Review { summary: string; findings: Finding[]; }

const severities = new Set<Severity>(['critical', 'high', 'medium', 'low']);
const categories = new Set<Category>(['security', 'logic', 'architecture', 'reliability', 'testing', 'maintainability']);

function validateReview(value: unknown): Review {
  if (!value || typeof value !== 'object') throw new Error('Review must be an object');
  const review = value as Record<string, unknown>;
  if (typeof review.summary !== 'string' || !Array.isArray(review.findings)) throw new Error('Invalid review shape');
  const findings = review.findings.map((item) => {
    if (!item || typeof item !== 'object') throw new Error('Invalid finding');
    const finding = item as Record<string, unknown>;
    if (typeof finding.file !== 'string' || typeof finding.line !== 'number' ||
      typeof finding.message !== 'string' || typeof finding.suggestion !== 'string' ||
      !severities.has(finding.severity as Severity) || !categories.has(finding.category as Category)) {
      throw new Error('Finding failed schema validation');
    }
    return finding as unknown as Finding;
  });
  return { summary: review.summary, findings };
}

function formatMarkdown(review: Review): string {
  const findings = review.findings.length === 0 ? 'No issues found.' : review.findings.map((f) =>
    `### ${f.severity[0].toUpperCase() + f.severity.slice(1)} — ${f.category}\n\n\`${f.file}:${f.line}\`\n\n${f.message}\n\nSuggested action:\n${f.suggestion}`
  ).join('\n\n');
  return `## AI PR Review\n\n### Summary\n\n${review.summary}\n\n${findings}\n\n---\n\nAI review is advisory. Human review is required before merge.`;
}

const inputPath = process.argv[2] ?? 'review.json';
const review = validateReview(JSON.parse(readFileSync(inputPath, 'utf8')));
process.stdout.write(formatMarkdown(review));
