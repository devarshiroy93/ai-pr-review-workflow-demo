# Example Scenario: Missing Authentication & Test Gap

This example documents the change introduced in the companion demo PR (`demo/insecure-user-endpoint`) to illustrate how the review workflow evaluates security and testing issues.

## Sample Change (`getUserById`)

```diff
-  if (!req.user) return res.status(401).json({ error: 'authentication required' });
   try {
     return res.status(200).json(getUser(req.params.id));
   } catch {