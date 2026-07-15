import { Body, Controller, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiSecurity } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsIn,
  IsOptional,
  MinLength,
  MaxLength,
  Min,
  Max,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ServiceKeyGuard } from '../../common/service-key.guard';
import { GosellrIntakeService } from './gosellr-intake.service';

export class StoreLocationDto {
  @IsNumber() @Min(-90) @Max(90)
  lat: number;

  @IsNumber() @Min(-180) @Max(180)
  lng: number;
}

export class StoreRegisteredDto {
  @IsString() @IsNotEmpty()
  store_id: string;

  @IsString() @IsIn(['gosellr'])
  source_platform: 'gosellr';

  @ValidateNested()
  @Type(() => StoreLocationDto)
  location: StoreLocationDto;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  store_name?: string;
}

/**
 * GoSellr -> ehb-franchises inbound integration.
 * GoSellr's franchises-client module POSTs here when a seller registers a store.
 * Guarded by the shared service key (x-service-key header).
 */
@ApiTags('GoSellr Intake')
@Controller('intake')
@UseGuards(ServiceKeyGuard)
@ApiSecurity('service-key')
export class GosellrIntakeController {
  constructor(private readonly intakeService: GosellrIntakeService) {}

  @Post('store-registered')
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOperation({
    summary: 'Notify ehb-franchises that a GoSellr store registered — triggers auto-creation',
  })
  async storeRegistered(@Body() dto: StoreRegisteredDto) {
    return this.intakeService.handleStoreRegistered(dto);
  }
}
