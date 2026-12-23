# Engineering Review Rules

## Security

- All protected API routes must verify authorization.
- Never log credentials, tokens or sensitive user data.
- Validate external input before processing it.

## Architecture

- API handlers should not access the database directly.
- Database access belongs in the repository/service layer.
- Business logic belongs in services, not controllers.

## Reliability

- External calls must handle failures.
- Avoid unsafe retries for non-idempotent operations.
- Error paths should produce useful structured errors.

## Testing

- New business logic should include tests.
- Do not reduce test coverage simply to make CI pass.

## Maintainability

- Prefer existing repository patterns over introducing new abstractions.
- Flag unnecessary complexity.

## High-risk changes

- Modifications under `.github/workflows/**`, `package.json`, `Dockerfile`, security configuration or test configuration require explicit human attention.
