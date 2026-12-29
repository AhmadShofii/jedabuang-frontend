import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { CreateDraftDto } from './dto/create-draft.dto.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('draft-barang')
  createBarangDraft(@Body() dto: CreateDraftDto) {
    return this.aiService.createBarangDraft(dto);
  }
}
