import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcrypt';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('AuthService', () => {
  const createUser = vi.fn();
  const findUser = vi.fn();
  const signAsync = vi.fn();
  const prisma = {
    user: { create: createUser, findUnique: findUser },
  } as unknown as PrismaService;
  const jwtService = { signAsync } as unknown as JwtService;
  const authService = new AuthService(prisma, jwtService);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('stores a bcrypt hash and returns no password data on registration', async () => {
    createUser.mockImplementation(async ({ data }) => ({
      id: 'user-id',
      email: data.email,
      createdAt: new Date(),
    }));

    const result = await authService.register({
      email: '  USER@example.com ',
      password: 'password123',
    });

    const [{ data }] = createUser.mock.calls[0];
    expect(data.email).toBe('user@example.com');
    expect(data.passwordHash).not.toBe('password123');
    expect(await compare('password123', data.passwordHash)).toBe(true);
    expect(result).not.toHaveProperty('passwordHash');
  });

  it('issues a JWT only after bcrypt confirms the password', async () => {
    findUser.mockResolvedValue({
      id: 'user-id',
      email: 'user@example.com',
      passwordHash: await hash('password123', 4),
    });
    signAsync.mockResolvedValue('signed-token');

    await expect(
      authService.login({
        email: 'USER@example.com',
        password: 'password123',
      }),
    ).resolves.toEqual({ accessToken: 'signed-token' });
    expect(signAsync).toHaveBeenCalledWith({
      sub: 'user-id',
      email: 'user@example.com',
    });
  });
});
