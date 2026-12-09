import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class UpdateMetaProgressoDto {
  @Transform(({ obj }) => obj.progresso)
  @IsInt()
  @Min(0)
  @Max(100)
  progresso: number;

  @IsOptional()
  @Transform(({ obj }) => obj.nota)
  @IsString()
  @MaxLength(4000)
  nota?: string;
}
