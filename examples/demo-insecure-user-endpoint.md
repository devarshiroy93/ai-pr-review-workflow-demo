# Demo branch: `demo/insecure-user-endpoint`

Use this change set to create the intentionally bad companion PR. It removes the authorization guard from `getUserById` and adds no request-level test for the not-found response. The AI reviewer should flag the missing authorization as high-severity security feedback and the missing error-path test as a testing gap.

```diff
-  if (!req.user) return res.status(401).json({ error: 'authentication required' });
   try {
     return res.status(200).json(getUser(req.params.id));
   } catch {
```

The baseline branch remains secure; this branch intentionally contains the insecure change so the reviewer can flag it in a pull request.
