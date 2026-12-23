# Architecture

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
