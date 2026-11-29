import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { config } from '../../config/env.js';
import crypto from 'crypto';

export const uploadsRouter = Router();

export interface StorageProvider {
  createUploadUrl(fileName: string, mimeType: string, purpose: string): Promise<{ uploadUrl: string; storageKey: string; expiresAt: string }>;
  createDownloadUrl(storageKey: string): Promise<{ downloadUrl: string; expiresAt: string }>;
  deleteFile(storageKey: string): Promise<boolean>;
}

export class LocalSecureStorageProvider implements StorageProvider {
  async createUploadUrl(fileName: string, mimeType: string, purpose: string): Promise<{ uploadUrl: string; storageKey: string; expiresAt: string }> {
    const randomId = crypto.randomBytes(16).toString('hex');
    const ext = fileName.split('.').pop()?.toLowerCase() || 'bin';
    const storageKey = `${purpose}/${randomId}.${ext}`;
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    return {
      uploadUrl: `${config.apiBaseUrl}/uploads/direct-upload?key=${encodeURIComponent(storageKey)}&token=${randomId}`,
      storageKey,
      expiresAt,
    };
  }

  async createDownloadUrl(storageKey: string): Promise<{ downloadUrl: string; expiresAt: string }> {
    const token = crypto.randomBytes(16).toString('hex');
    return {
      downloadUrl: `${config.apiBaseUrl}/uploads/file/${encodeURIComponent(storageKey)}?access_token=${token}`,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };
  }

  async deleteFile(storageKey: string): Promise<boolean> {
    return true;
  }
}

const storageProvider = new LocalSecureStorageProvider();

const presignedUrlSchema = z.object({
  fileName: z.string().min(3),
  fileType: z.string(),
  fileSizeBytes: z.number().max(10 * 1024 * 1024, 'File size cannot exceed 10MB'),
  purpose: z.enum(['RESUME', 'BUSINESS_VERIFICATION', 'AVATAR', 'CHAT_ATTACHMENT']),
});

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'image/jpg',
];

// POST /uploads/presigned-url
uploadsRouter.post(
  '/presigned-url',
  authenticateJwt,
  validateRequest({ body: presignedUrlSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { fileName, fileType, purpose } = req.body;

      if (!ALLOWED_MIME_TYPES.includes(fileType.toLowerCase())) {
        return res.status(400).json({
          statusCode: 400,
          error: 'UnsupportedMediaType',
          message: `File format ${fileType} is not supported. Allowed: PDF, DOC, DOCX, JPG, PNG.`,
        });
      }

      const result = await storageProvider.createUploadUrl(fileName, fileType, purpose);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }
);

// GET /uploads/download-url/:key
uploadsRouter.get(
  '/download-url/:key',
  authenticateJwt,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await storageProvider.createDownloadUrl(req.params.key);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }
);
