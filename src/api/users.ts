import { createUser, getUser } from '../services/user-service';

export interface RequestLike {
  body?: { email?: unknown; displayName?: unknown };
  params: { id: string };
  user?: { id: string };
}

export interface ResponseLike {
  status(code: number): ResponseLike;
  json(value: unknown): ResponseLike;
}

export function postUser(req: RequestLike, res: ResponseLike): ResponseLike {
  const { email, displayName } = req.body ?? {};
  if (typeof email !== 'string' || typeof displayName !== 'string') {
    return res.status(400).json({ error: 'email and displayName are required' });
  }
  try {
    return res.status(201).json(createUser({ email, displayName }));
  } catch {
    return res.status(400).json({ error: 'invalid user input' });
  }
}

export function getUserById(req: RequestLike, res: ResponseLike): ResponseLike {
  if (!req.user) return res.status(401).json({ error: 'authentication required' });
  try {
    return res.status(200).json(getUser(req.params.id));
  } catch {
    return res.status(404).json({ error: 'user not found' });
  }
}
