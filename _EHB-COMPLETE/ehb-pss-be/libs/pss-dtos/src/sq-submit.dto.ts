import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

/**
 * POST /sq/submit — Request body
 *
 * Sent by platform backend (via pss-client) when a user clicks
 * "Send for Approval" on an entity.
 *
 * Ref: pss-api-contract.md § 1
 */
export class SqSubmitRequestDto {
  @ApiProperty({
    description: 'UUID of the entity being submitted',
    example: '99f72deb-e8de-4b42-91bc-a7de665ca54a',
  })
  @IsUUID()
  entity_id: string;

  @ApiProperty({
    description: 'Type of entity — matches platform entity_types registry',
    example: 'product',
  })
  @IsString()
  @IsNotEmpty()
  entity_type: string;

  @ApiPropertyOptional({
    description:
      'Subtype within entity_type (e.g. store business_type, profile role). ' +
      'PSS resolves criteria as the base ("*") set merged with this subtype overlay, ' +
      'and routing rules can be scoped to it. Omit/empty = "*" (base only). ' +
      'PSS treats this as an opaque string - the producing platform owns the allowed values.',
    example: 'wholesale',
  })
  @IsString()
  @IsOptional()
  entity_subtype?: string;

  @ApiProperty({
    description: 'UUID of the user who owns the entity',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @IsUUID()
  user_id: string;

  @ApiProperty({
    description: 'Platform ID of the submitting platform',
    example: 'gosellr',
  })
  @IsString()
  @IsNotEmpty()
  platform_id: string;

  @ApiProperty({
    description: 'Entity data fields to evaluate against platform criteria',
    example: {
      title: 'Samsung Galaxy S24',
      description: 'Brand new sealed box',
      price: 85000,
      images: ['img1.jpg', 'img2.jpg'],
      category: 'electronics',
      seller_license: 'LIC-12345',
    },
  })
  @IsObject()
  entity_data: Record<string, unknown>;
}

/**
 * POST /sq/submit — Success response
 */
export class SqSubmitResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'req_abc123' })
  sq_request_id: string;

  @ApiProperty({ example: 'pending' })
  status: string;

  @ApiProperty({ example: 'SQ request submitted successfully' })
  message: string;
}

/**
 * POST /sq/submit — Already has active SQ response
 */
export class SqAlreadyActiveResponseDto {
  @ApiProperty({ example: false })
  success: boolean;

  @ApiProperty({ example: 'ALREADY_HAS_SQ' })
  code: string;

  @ApiPropertyOptional({ example: 5 })
  current_sq_level?: number;

  @ApiProperty({ example: 'Entity already has an active SQ level' })
  message: string;
}
