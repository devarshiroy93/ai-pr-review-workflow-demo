import { randomUUID } from 'node:crypto';
import { findUserById, saveUser, User } from '../db/users';

export interface CreateUserInput {
  email: string;
  displayName: string;
}

export function createUser(input: CreateUserInput): User {
  const email = input.email.trim().toLowerCase();
  const displayName = input.displayName.trim();

  if (!email.includes('@') || displayName.length < 2) {
    throw new Error('email and displayName are invalid');
  }

  return saveUser({ id: randomUUID(), email, displayName });
}

export function getUser(id: string): User {
  const user = findUserById(id);
  if (!user) throw new Error('user not found');
  return user;
}
