import { clearUsers } from '../src/db/users';
import { createUser, getUser } from '../src/services/user-service';

describe('user service', () => {
  beforeEach(() => clearUsers());

  it('normalizes and stores a valid user', () => {
    const user = createUser({ email: ' Ada@Example.com ', displayName: 'Ada' });
    expect(user.email).toBe('ada@example.com');
    expect(getUser(user.id)).toEqual(user);
  });

  it('rejects invalid input', () => {
    expect(() => createUser({ email: 'invalid', displayName: 'A' })).toThrow();
  });

  it('reports a missing user', () => {
    expect(() => getUser('missing')).toThrow('user not found');
  });
});
