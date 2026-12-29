import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateDraftDto {
  @IsString({ message: 'Deskripsi harus berupa teks.' })
  @MinLength(10, { message: 'Deskripsi minimal 10 karakter.' })
  @MaxLength(500, { message: 'Deskripsi maksimal 500 karakter.' })
  description!: string;
}
