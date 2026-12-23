# Guardrailed AI Pull Request Review

This repository demonstrates a simplified version of an AI-assisted
pull request review workflow I designed for use across multiple codebases.

The original implementation operated in a private enterprise environment.
This repository uses synthetic code and simplified integrations so that
the workflow can be shared publicly without exposing proprietary code,
internal systems or company information.

## Workflow

```text
PR opened/updated → GitHub Actions → Lint / Typecheck / Tests
      → Gather diff + repository context + engineering rules
      → LLM review → Validate structured response → Post findings to PR
      → Human reviewer makes final decision
```

**[See the live demo PR → #1](https://github.com/devarshiroy93/ai-pr-review-workflow-demo/pull/1)**

AI review supplements deterministic tooling; it does not replace linting, type checks or automated tests. The action has only `contents: read` and `pull-requests: write` permissions. The API key comes from the `OPENAI_API_KEY` GitHub Actions secret and is never logged.

## Architecture

```text
                    Pull Request
                         │
                         ▼
                  GitHub Actions
                         │
               ┌─────────┴─────────┐
               ▼                   ▼
       Deterministic Checks    Context Builder
       ───────────────────     ───────────────
       Lint                    Diff
       TypeScript              Related files
       Tests                   Repository rules
       Static checks           PR metadata
               │                   │
               └─────────┬─────────┘
                         ▼
                    LLM Reviewer
                         │
                         ▼
                Schema Validation
                         │
                         ▼
                   PR Findings
                         │
                         ▼
                   Human Review
```

## What the demo shows

- Context gathering includes the diff, surrounding code, related files, PR metadata and `config/review-rules.md`.
- For simplicity, this demo uses explicit related-file mappings; the production workflow used broader repository context discovery.
- Reviews are schema-validated JSON before any comment is posted.
- Pull request content is explicitly treated as untrusted input. Model output is never executed as shell commands.
- Changes to `.github/workflows/**`, `package.json`, `Dockerfile`, security configuration or test configuration should receive explicit human attention.
- The AI never approves or merges a pull request.

Human reviewers retain responsibility for architecture, business logic, security impact, production blast radius and merge approval.

## What I Iterated On

### Initial approach

The first version reviewed mainly the PR diff.

### Problem

This produced generic feedback and false positives because the model lacked surrounding code, existing architecture, repository conventions and related APIs.

### Iterations

1. Added surrounding files and related dependencies.
2. Added repository-specific engineering rules for architecture and security.
3. Kept linting, static checks, types and tests deterministic rather than asking the LLM to reproduce them.
4. Required schema-validated structured responses before posting comments.
5. Kept AI review advisory so human approval remains mandatory.

## Production Context

The production version of this workflow was introduced across 20+ repositories. It combined deterministic checks with LLM-assisted review and repository-specific engineering guardrails. The workflow reduced common implementation and testing defects by approximately 15%. This repository is a simplified public demonstration of the approach; the underlying enterprise measurement data is not included here.

## Demo PR

The intended companion branch is `demo/insecure-user-endpoint`. It demonstrates a missing authorization check, a controller that bypasses the service layer, and a missing error-path test so the review can flag realistic issues without using proprietary code.

## Local development

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

To format a validated sample response as a PR comment:

```bash
node dist/scripts/review-pr.js examples/review.json
```

The public artifact is a sanitized recreation of an engineering workflow, not the proprietary production implementation.
