// @ts-nocheck
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

export type UploadKind = 'image' | 'video' | 'document';

export interface PresignResult {
  uploadUrl: string;
  key: string;
  expiresAt: string;
}

export interface DirectUploadResult {
  url: string;
  key: string;
  sizeBytes: number;
}

interface KindLimits {
  mimeTypes: readonly string[];
  maxSizeBytes: number;
}

const KIND_LIMITS: Record<UploadKind, KindLimits> = {
  image: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'],
    maxSizeBytes: 10 * 1024 * 1024,
  },
  video: {
    mimeTypes: ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'],
    maxSizeBytes: 500 * 1024 * 1024,
  },
  document: {
    mimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
    ],
    maxSizeBytes: 50 * 1024 * 1024,
  },
};

/**
 * S3-compatible object storage backend.
 *
 * Currently targeting Hetzner Object Storage (virtual-hosted URL style):
 *   https://<bucket>.<region>.your-objectstorage.com/<key>
 *
 * Why Hetzner over Cloudflare R2:
 *  - R2 is blocked by Pakistani PTA HTTPS deep-packet-inspection
 *  - Hetzner Object Storage is in the SAME datacenter as our VPS (Nuremberg)
 *  - Sub-ms latency for backend->storage uploads
 */
@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);
  private readonly accessKeyId: string;
  private readonly secretAccessKey: string;
  private readonly bucket: string;
  private readonly region: string;       // e.g. "nbg1"
  private readonly prefix: string;       // logical sub-folder, e.g. "pss"
  private readonly endpointHost: string; // e.g. "your-objectstorage.com"

  constructor(private readonly config: ConfigService) {
    this.accessKeyId = config.getOrThrow<string>('STORAGE_ACCESS_KEY');
    this.secretAccessKey = config.getOrThrow<string>('STORAGE_SECRET_KEY');
    this.bucket = config.getOrThrow<string>('STORAGE_BUCKET');
    this.region = config.getOrThrow<string>('STORAGE_REGION');
    this.prefix = config.get<string>('STORAGE_KEY_PREFIX', 'pss');
    this.endpointHost = config.get<string>('STORAGE_ENDPOINT_HOST', 'your-objectstorage.com');
  }

  /** Virtual-hosted bucket hostname: <bucket>.<region>.your-objectstorage.com */
  private host(): string {
    return `${this.bucket}.${this.region}.${this.endpointHost}`;
  }

  getLimits() {
    return Object.entries(KIND_LIMITS).reduce((acc, [kind, limits]) => {
      acc[kind] = { mimeTypes: [...limits.mimeTypes], maxSizeMB: limits.maxSizeBytes / (1024 * 1024) };
      return acc;
    }, {} as Record<string, unknown>);
  }

  async createPresignedUploadUrl(params: {
    kind: UploadKind;
    resource: string;
    resourceId: string;
    filename: string;
    contentType: string;
    sizeBytes: number;
  }): Promise<PresignResult> {
    this.validate(params);

    const ext = params.filename.includes('.') ? '.' + params.filename.split('.').pop()!.toLowerCase() : '';
    const uuid = crypto.randomUUID();
    const key = [this.prefix, this.sanitize(params.resource), this.sanitize(params.resourceId), `${uuid}${ext}`].join('/');

    const expiresIn = 900;
    const url = await this.presignPut(key, params.contentType, expiresIn);
    const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();

    this.logger.log(`Presigned upload: ${key}`);
    return { uploadUrl: url, key, expiresAt };
  }

  /**
   * Direct (server-side) upload to Hetzner Object Storage.
   * Browser POSTs the file to our backend (multipart), backend PUTs it to
   * Hetzner from the VPS network. Hetzner OS is in the same datacenter as
   * the VPS, so this is faster than going direct from the browser.
   */
  async directUpload(params: {
    kind: UploadKind;
    resource: string;
    resourceId: string;
    filename: string;
    contentType: string;
    body: Buffer;
  }): Promise<DirectUploadResult> {
    this.validate({
      kind: params.kind,
      contentType: params.contentType,
      sizeBytes: params.body?.length ?? 0,
      resource: params.resource,
      resourceId: params.resourceId,
    });

    const ext = params.filename.includes('.')
      ? '.' + params.filename.split('.').pop()!.toLowerCase()
      : '';
    const uuid = crypto.randomUUID();
    const key = [
      this.prefix,
      this.sanitize(params.resource),
      this.sanitize(params.resourceId),
      `${uuid}${ext}`,
    ].join('/');

    const host = this.host();
    const endpoint = `https://${host}`;
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const dateTimeStr = now.toISOString().replace(/[:-]/g, '').slice(0, 15) + 'Z';
    const service = 's3';

    const credentialScope = `${dateStr}/${this.region}/${service}/aws4_request`;
    // Virtual-hosted style: bucket is in the host, so URI is just /<key>
    const canonicalUri = '/' + key;
    const payloadHash = crypto.createHash('sha256').update(params.body).digest('hex');

    const canonicalHeaders =
      `content-type:${params.contentType}\n` +
      `host:${host}\n` +
      `x-amz-content-sha256:${payloadHash}\n` +
      `x-amz-date:${dateTimeStr}\n`;
    const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';

    const canonicalRequest = ['PUT', canonicalUri, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
    const stringToSign = ['AWS4-HMAC-SHA256', dateTimeStr, credentialScope, this.sha256(canonicalRequest)].join('\n');
    const signingKey = this.getSigningKey(dateStr, this.region, service);
    const signature = this.hmac(signingKey, stringToSign, 'hex') as string;
    const authorization =
      `AWS4-HMAC-SHA256 Credential=${this.accessKeyId}/${credentialScope}, ` +
      `SignedHeaders=${signedHeaders}, Signature=${signature}`;

    const res = await fetch(`${endpoint}${canonicalUri}`, {
      method: 'PUT',
      headers: {
        'content-type': params.contentType,
        host,
        'x-amz-content-sha256': payloadHash,
        'x-amz-date': dateTimeStr,
        authorization,
      },
      body: params.body,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      this.logger.error(`Storage upload failed: ${res.status} ${res.statusText} :: ${text.slice(0, 500)}`);
      throw new BadRequestException(`Upload to storage failed (${res.status})`);
    }

    const publicBase = (this.config.get<string>('STORAGE_PUBLIC_URL') ?? endpoint).replace(/\/$/, '');
    const url = `${publicBase}/${key}`;

    this.logger.log(`Direct upload OK: ${key} (${params.body.length} bytes)`);
    return { url, key, sizeBytes: params.body.length };
  }

  async deleteObject(key: string): Promise<void> {
    const host = this.host();
    const endpoint = `https://${host}`;
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const dateTimeStr = now.toISOString().replace(/[:-]/g, '').slice(0, 15) + 'Z';
    const service = 's3';

    const credentialScope = `${dateStr}/${this.region}/${service}/aws4_request`;
    const canonicalUri = '/' + key;
    const canonicalHeaders = `host:${host}\nx-amz-date:${dateTimeStr}\n`;
    const signedHeaders = 'host;x-amz-date';
    const payloadHash = this.sha256('');

    const canonicalRequest = ['DELETE', canonicalUri, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
    const stringToSign = ['AWS4-HMAC-SHA256', dateTimeStr, credentialScope, this.sha256(canonicalRequest)].join('\n');
    const signingKey = this.getSigningKey(dateStr, this.region, service);
    const signature = this.hmac(signingKey, stringToSign, 'hex') as string;
    const authorization = `AWS4-HMAC-SHA256 Credential=${this.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

    const res = await fetch(`${endpoint}${canonicalUri}`, {
      method: 'DELETE',
      headers: { host, 'x-amz-date': dateTimeStr, authorization },
    });

    if (!res.ok && res.status !== 404) {
      throw new NotFoundException(`Object not found or delete failed: ${key}`);
    }
    this.logger.log(`Deleted object: ${key}`);
  }

  private async presignPut(key: string, contentType: string, expiresIn: number): Promise<string> {
    const host = this.host();
    const endpoint = `https://${host}`;
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const dateTimeStr = now.toISOString().replace(/[:-]/g, '').slice(0, 15) + 'Z';
    const service = 's3';

    const credentialScope = `${dateStr}/${this.region}/${service}/aws4_request`;
    const queryParams = new URLSearchParams({
      'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
      'X-Amz-Credential': `${this.accessKeyId}/${credentialScope}`,
      'X-Amz-Date': dateTimeStr,
      'X-Amz-Expires': String(expiresIn),
      'X-Amz-SignedHeaders': 'host',
    });

    const canonicalUri = '/' + key;
    const canonicalRequest = ['PUT', canonicalUri, queryParams.toString(), `host:${host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
    const stringToSign = ['AWS4-HMAC-SHA256', dateTimeStr, credentialScope, this.sha256(canonicalRequest)].join('\n');
    const signature = this.hmac(this.getSigningKey(dateStr, this.region, service), stringToSign, 'hex') as string;

    queryParams.set('X-Amz-Signature', signature);
    return `${endpoint}${canonicalUri}?${queryParams.toString()}`;
  }

  private validate(params: { kind: UploadKind; contentType: string; sizeBytes: number; resource: string; resourceId: string }): void {
    const limits = KIND_LIMITS[params.kind];
    if (!limits) throw new BadRequestException(`Unknown upload kind: ${params.kind}`);
    if (!(limits.mimeTypes as readonly string[]).includes(params.contentType)) {
      throw new BadRequestException(`Content type ${params.contentType} not allowed for ${params.kind}. Allowed: ${limits.mimeTypes.join(', ')}`);
    }
    if (params.sizeBytes <= 0) throw new BadRequestException('sizeBytes must be greater than 0');
    if (params.sizeBytes > limits.maxSizeBytes) throw new BadRequestException(`File too large. Max for ${params.kind}: ${this.fmtSize(limits.maxSizeBytes)}`);
    if (!params.resource || !params.resourceId) throw new BadRequestException('resource and resourceId are required');
  }

  private sanitize(s: string): string { return s.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64); }

  private fmtSize(bytes: number): string {
    if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
  }

  private sha256(data: string): string { return crypto.createHash('sha256').update(data, 'utf8').digest('hex'); }

  private hmac(key: Buffer | string, data: string, encoding?: crypto.BinaryToTextEncoding) {
    const h = crypto.createHmac('sha256', key).update(data, 'utf8');
    return encoding ? h.digest(encoding) : h.digest();
  }

  private getSigningKey(dateStr: string, region: string, service: string): Buffer {
    const kDate = this.hmac('AWS4' + this.secretAccessKey, dateStr) as Buffer;
    const kRegion = this.hmac(kDate, region) as Buffer;
    const kService = this.hmac(kRegion, service) as Buffer;
    return this.hmac(kService, 'aws4_request') as Buffer;
  }
}
