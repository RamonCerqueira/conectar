import { OmitType, PartialType, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayMaxSize, IsArray, IsOptional, IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePacienteDto, CreateResponsavelDto, CreateDiagnosticoDto } from './create-paciente.dto';

export class UpdateResponsavelDto extends CreateResponsavelDto {
  @ApiPropertyOptional() @IsOptional() @IsUUID() id?: string;
}

export class UpdateDiagnosticoDto extends CreateDiagnosticoDto {
  @ApiPropertyOptional() @IsOptional() @IsUUID() id?: string;
}

export class UpdatePacienteDto extends PartialType(OmitType(CreatePacienteDto, ['responsaveis', 'diagnosticos'] as const)) {
  @ApiPropertyOptional({ type: [UpdateResponsavelDto] })
  @IsOptional() @IsArray() @ArrayMaxSize(5) @ValidateNested({ each: true })
  @Type(() => UpdateResponsavelDto) responsaveis?: UpdateResponsavelDto[];

  @ApiPropertyOptional({ type: [UpdateDiagnosticoDto] })
  @IsOptional() @IsArray() @ValidateNested({ each: true })
  @Type(() => UpdateDiagnosticoDto) diagnosticos?: UpdateDiagnosticoDto[];
}
