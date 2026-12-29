import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthModule } from '../auth/auth.module.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiModule } from './ai.module.js';
import { AiService } from './ai.service.js';
import { BarangModule } from '../barang/barang.module.js';

describe('AI and private resource module wiring', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('resolves the AI service and JWT guards with module-scoped providers', async () => {
    vi.stubEnv('JWT_SECRET', 'test-secret-with-more-than-thirty-two-characters');

    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        AuthModule,
        AiModule,
        BarangModule,
      ],
    }).compile();

    try {
      expect(moduleRef.select(AiModule).get(AiService)).toBeInstanceOf(AiService);
      expect(
        moduleRef.select(AiModule).get(JwtAuthGuard),
      ).toBeInstanceOf(JwtAuthGuard);
      expect(
        moduleRef.select(BarangModule).get(JwtAuthGuard),
      ).toBeInstanceOf(JwtAuthGuard);
    } finally {
      await moduleRef.close();
    }
  });
});
