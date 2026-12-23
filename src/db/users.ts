export interface User {
  id: string;
  email: string;
  displayName: string;
}

const users = new Map<string, User>();

export function saveUser(user: User): User {
  users.set(user.id, user);
  return user;
}

export function findUserById(id: string): User | undefined {
  return users.get(id);
}

export function clearUsers(): void {
  users.clear();
}
