import { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';
import { BadRequestError } from '../utils/errors';
import { sanitizeNoSqlPayload } from '../utils/crypto';

export function validateBody<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const clean = sanitizeNoSqlPayload(req.body);
    const parsed = schema.safeParse(clean);
    if (!parsed.success) {
      return next(
        new BadRequestError('Validation failed', 'VALIDATION_ERROR', parsed.error.flatten())
      );
    }
    req.body = parsed.data;
    next();
  };
}

export function validateQuery<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const clean = sanitizeNoSqlPayload(req.query);
    const parsed = schema.safeParse(clean);
    if (!parsed.success) {
      return next(
        new BadRequestError('Invalid query parameters', 'VALIDATION_ERROR', parsed.error.flatten())
      );
    }
    req.query = parsed.data as Request['query'];
    next();
  };
}
