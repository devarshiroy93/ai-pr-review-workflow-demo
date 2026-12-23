## AI PR Review

### Summary

2 issues found.

### High — Security

`src/api/users.ts:28`

The endpoint retrieves user information without checking authorization.

Suggested action: Add an authorization check before calling `getUser()`.

### Medium — Testing

The new error path does not have test coverage.

---

AI review is advisory. Human review is required before merge.
