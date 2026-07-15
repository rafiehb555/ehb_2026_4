import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';
import { UploadKind } from '../uploads.service';

const UPLOAD_KINDS: UploadKind[] = ['image', 'video', 'document'];

export class PresignRequestDto {
  @ApiProperty({ enum: UPLOAD_KINDS, example: 'image' })
  @IsEnum(UPLOAD_KINDS)
  kind: UploadKind;

  @ApiProperty({ description: 'Logical resource bucket (e.g. "users", "cnic")', example: 'users' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9_-]+$/i, { message: 'resource must be alphanumeric / underscore / hyphen' })
  resource: string;

  @ApiProperty({ description: 'ID of the parent record', example: '671c2f0f8d4a1b2c3d4e5f60' })
  @IsString()
  @IsNotEmpty()
  resourceId: string;

  @ApiProperty({ description: 'Original filename (extension only used)', example: 'cnic-front.jpg' })
  @IsString()
  @IsNotEmpty()
  filename: string;

  @ApiProperty({ description: 'Client-declared MIME type', example: 'image/jpeg' })
  @IsString()
  @IsNotEmpty()
  contentType: string;

  @ApiProperty({ description: 'File size in bytes', example: 524288, minimum: 1, maximum: 500 * 1024 * 1024 })
  @IsInt()
  @Min(1)
  @Max(500 * 1024 * 1024)
  sizeBytes: number;
}
