import path from 'node:path';
import multer from 'multer';
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  ALLOWED_ATTACHMENT_MIME_TYPES,
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_ATTACHMENT_SIZE_BYTES,
  MAX_AVATAR_SIZE_BYTES,
} from '@strata/shared';
import { BadRequestError } from '../utils/errors';

const allowedAttachmentSet = new Set<string>(ALLOWED_ATTACHMENT_MIME_TYPES);
const allowedAttachmentExtSet = new Set<string>(ALLOWED_ATTACHMENT_EXTENSIONS);
const allowedImageSet = new Set<string>(ALLOWED_IMAGE_MIME_TYPES);

export const attachmentUploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_ATTACHMENT_SIZE_BYTES,
    files: 5,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedAttachmentSet.has(file.mimetype) || !allowedAttachmentExtSet.has(ext)) {
      cb(
        new BadRequestError(
          `Unsupported file type (${file.mimetype}). Allowed: PDF, PNG, JPG, WebP, DOCX, XLSX, ZIP`,
          'INVALID_FILE_TYPE'
        )
      );
      return;
    }
    cb(null, true);
  },
});

export const imageUploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_AVATAR_SIZE_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if (!allowedImageSet.has(file.mimetype)) {
      cb(
        new BadRequestError(
          'Only PNG, JPG, and WebP images up to 2MB are allowed',
          'INVALID_IMAGE_TYPE'
        )
      );
      return;
    }
    cb(null, true);
  },
});
