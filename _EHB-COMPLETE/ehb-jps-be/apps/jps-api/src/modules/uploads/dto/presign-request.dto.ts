import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsString, Matches, Max, Min } from 'class-validator';
import { UploadKind } from '../uploads.service';

const UPLOAD_KINDS: UploadKind[] = ['image', 'video', 'document'];

export class PresignRequestDto {
  @ApiProperty({ enum: UPLOAD_KINDS, example: 'image' })
  @IsEnum(UPLOAD_KINDS)
  kind: UploadKind;

  @ApiProperty({ example: 'profiles' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9_-]+$/i)
  resource: string;

  @ApiProperty({ example: '671c2f0f8d4a1b2c3d4e5f60' })
  @IsString()
  @IsNotEmpty()
  resourceId: string;

  @ApiProperty({ example: 'cnic-front.jpg' })
  @IsString()
  @IsNotEmpty()
  filename: string;

  @ApiProperty({ example: 'image/jpeg' })
  @IsString()
  @IsNotEmpty()
  contentType: string;

  @ApiProperty({ example: 524288, minimum: 1, maximum: 500 * 1024 * 1024 })
  @IsInt()
  @Min(1)
  @Max(500 * 1024 * 1024)
  sizeBytes: number;
}
