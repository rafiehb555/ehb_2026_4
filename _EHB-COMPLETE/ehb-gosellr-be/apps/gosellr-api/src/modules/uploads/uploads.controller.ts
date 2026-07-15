// @ts-nocheck
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PresignRequestDto } from './dto/presign-request.dto';
import { DirectUploadResult, PresignResult, UploadsService, UploadKind } from './uploads.service';

@ApiTags('uploads')
@Controller('uploads')
export class UploadsController {
  constructor(private readonly uploads: UploadsService) {}

  @Get('limits')
  @ApiOperation({ summary: 'Get current upload limits' })
  getLimits() {
    return this.uploads.getLimits();
  }

  @Post('presign')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get a presigned upload URL for direct R2 upload' })
  async presign(@Body() dto: PresignRequestDto): Promise<PresignResult> {
    return this.uploads.createPresignedUploadUrl(dto);
  }

  /**
   * Direct upload — accepts multipart/form-data and streams the file to R2
   * from the backend. Use this when the client cannot reach R2 directly
   * (e.g. ISP/PTA TLS interception of *.r2.cloudflarestorage.com).
   */
  @Post('direct')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 500 * 1024 * 1024 },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file', 'kind', 'resource', 'resourceId'],
      properties: {
        file: { type: 'string', format: 'binary' },
        kind: { type: 'string', enum: ['image', 'video', 'document'] },
        resource: { type: 'string', example: 'products' },
        resourceId: { type: 'string', example: 'draft' },
      },
    },
  })
  @ApiOperation({ summary: 'Server-proxied upload (bypasses client-side R2 blocking)' })
  async direct(
    @UploadedFile() file: any,
    @Body('kind') kind: UploadKind,
    @Body('resource') resource: string,
    @Body('resourceId') resourceId: string,
  ): Promise<DirectUploadResult> {
    if (!file) throw new BadRequestException('file field is required (multipart/form-data)');
    if (!kind) throw new BadRequestException('kind is required');
    if (!resource) throw new BadRequestException('resource is required');
    if (!resourceId) throw new BadRequestException('resourceId is required');

    return this.uploads.directUpload({
      kind,
      resource,
      resourceId,
      filename: file.originalname ?? 'upload.bin',
      contentType: file.mimetype ?? 'application/octet-stream',
      body: file.buffer,
    });
  }

  @Delete(':key(*)')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete an uploaded object from R2' })
  async delete(@Param('key') key: string): Promise<void> {
    await this.uploads.deleteObject(key);
  }
}
