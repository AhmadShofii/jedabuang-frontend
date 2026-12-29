import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { JwtAuthGuard } from './jwt-auth.guard.js';

describe('JwtAuthGuard', () => {
  const verifyAsync = vi.fn();
  const guard = new JwtAuthGuard({
    verifyAsync,
  } as unknown as JwtService);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  function context(authorization?: string) {
    return {
      switchToHttp: () => ({
        getRequest: () => ({ headers: { authorization } }),
      }),
    } as never;
  }

  it('verifies a Bearer token', async () => {
    verifyAsync.mockResolvedValue({ sub: 'user-id' });

    await expect(
      guard.canActivate(context('Bearer valid-token')),
    ).resolves.toBe(true);
    expect(verifyAsync).toHaveBeenCalledWith('valid-token');
  });

  it('rejects a missing or invalid token with 401', async () => {
    await expect(guard.canActivate(context())).rejects.toBeInstanceOf(
      UnauthorizedException,
    );

    verifyAsync.mockRejectedValue(new Error('invalid token'));
    await expect(
      guard.canActivate(context('Bearer invalid-token')),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
