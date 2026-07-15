import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { Prisma } from '@prisma/client';

/**
 * Maps Prisma known-request errors to clean HTTP responses instead of letting
 * them bubble up as 500s.
 *
 * The big one post-Mongo→Postgres migration is P2023: a malformed id (e.g. a
 * stale 24-char Mongo ObjectId from an old client or bookmark) reaches a
 * `where: { id }` on a `@db.Uuid` column and Prisma throws
 * "Error creating UUID, invalid length". Without this filter that surfaces as
 * HTTP 500; with it, the caller gets a 400.
 *
 *   P2023 → 400  (malformed id / inconsistent column data)
 *   P2025 → 404  (record not found — e.g. update/delete on a missing row)
 *   P2002 → 409  (unique constraint violation)
 *
 * Anything else is re-thrown so the default exception handler still produces a
 * 500 (we don't want to silently mask unknown DB failures).
 */
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();
    const req = ctx.getRequest();
    const path: string = httpAdapter.getRequestUrl(req) ?? '';

    let status: number;
    let message: string;

    switch (exception.code) {
      case 'P2023': // malformed id (invalid UUID), inconsistent column data
        status = HttpStatus.BAD_REQUEST;
        message = 'Invalid id format — expected a UUID.';
        break;
      case 'P2025': // record not found for update/delete/connect
        status = HttpStatus.NOT_FOUND;
        message =
          (exception.meta?.['cause'] as string | undefined) ?? 'Record not found.';
        break;
      case 'P2002': {
        // unique constraint violation
        status = HttpStatus.CONFLICT;
        const target = exception.meta?.['target'];
        const fields = Array.isArray(target) ? target.join(', ') : String(target ?? '');
        message = fields
          ? `A record with the same ${fields} already exists.`
          : 'Unique constraint violation.';
        break;
      }
      default:
        // Unknown Prisma error — log and let the default handler 500 it.
        this.logger.error(
          `Unhandled Prisma error ${exception.code} on ${path}: ${exception.message}`,
        );
        throw exception;
    }

    this.logger.warn(`Prisma ${exception.code} → HTTP ${status} on ${path}: ${message}`);

    httpAdapter.reply(
      ctx.getResponse(),
      {
        statusCode: status,
        error: HttpStatus[status],
        message,
        code: exception.code,
      },
      status,
    );
  }
}
