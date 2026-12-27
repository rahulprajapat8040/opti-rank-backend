import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateOrganizationDTO {
  @ApiProperty({
    example: 'OPTI tracker',
    description: 'name of the organization',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'opti-tracker',
    description: 'unique slug of the organization',
  })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiPropertyOptional({
    example: 'https://opti.com',
    description: 'website url of the organization',
  })
  @IsOptional()
  websiteUrl: string;

  @ApiPropertyOptional({
    example: 'uploads/logo/logo.webp',
    description: 'Logo of the organization',
  })
  @IsNotEmpty()
  @IsString()
  logoUrl: string;
}
