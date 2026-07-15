'use client';

import { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/store';

/**
 * Upload kind controls server-side size + MIME validation.
 * Keep this in sync with backend KIND_LIMITS in
 * apps/gosellr-api/src/modules/uploads/uploads.service.ts
 */
export type UploadKind = 'image' | 'video' | 'document';

export interface UploadOptions {
  kind: UploadKind;
  resource: string;
  resourceId: string;
}

/**
 * Backend response from POST /uploads/direct.
 * Matches DirectUploadResult in uploads.service.ts.
 */
interface DirectUploadResponse {
  url: string;       // public CDN URL ready to save into the form
  key: string;       // R2 object key (for delete later)
  sizeBytes: number;
}

/**
 * Hook that uploads a file through the backend proxy:
 *   Browser → POST /uploads/direct (multipart) → backend PUTs to R2 → returns URL
 *
 * Why proxy through the backend instead of direct-to-R2?
 *   Pakistani ISPs (PTA) perform TLS deep-packet-inspection that breaks the
 *   handshake to *.r2.cloudflarestorage.com for many users. The Hetzner VPS
 *   has clean routing to Cloudflare, so we let the backend talk to R2.
 *
 * Usage:
 *   const { upload, progress, isUploading, error } = useFileUpload();
 *   const url = await upload(file, { kind: 'image', resource: 'products', resourceId: 'temp' });
 *   // Save `url` into your form / product.image_url
 */
export function useFileUpload() {
  const apiBase =
    process.env.NEXT_PUBLIC_GOSELLR_API_URL ?? 'http://localhost:3002';

  const token = useSelector((s: RootState) => s.auth.token);

  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(
    async (file: File, opts: UploadOptions): Promise<string> => {
      setIsUploading(true);
      setProgress(0);
      setError(null);

      try {
        const form = new FormData();
        form.append('file', file);
        form.append('kind', opts.kind);
        form.append('resource', opts.resource);
        form.append('resourceId', opts.resourceId);

        // XHR (not fetch) so we can track upload-progress events.
        const response = await new Promise<DirectUploadResponse>((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open('POST', `${apiBase}/uploads/direct`);
          if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
          // IMPORTANT: don't set Content-Type — the browser must fill in the
          // multipart boundary parameter itself.

          xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
              setProgress(Math.round((e.loaded / e.total) * 100));
            }
          };

          xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              try {
                resolve(JSON.parse(xhr.responseText));
              } catch {
                reject(new Error('Invalid JSON response from upload endpoint'));
              }
            } else {
              let msg = `Upload failed (${xhr.status})`;
              try {
                const body = JSON.parse(xhr.responseText);
                msg = body?.message ?? body?.error ?? msg;
              } catch {
                /* keep generic message */
              }
              reject(new Error(msg));
            }
          };
          xhr.onerror = () => reject(new Error('Network error during upload'));
          xhr.send(form);
        });

        setProgress(100);

        if (!response.url) {
          throw new Error('Backend returned an invalid response (missing url)');
        }
        return response.url;
      } catch (e) {
        const message = e instanceof Error ? e.message : 'Upload failed';
        setError(message);
        throw e;
      } finally {
        setIsUploading(false);
      }
    },
    [apiBase, token],
  );

  return { upload, progress, isUploading, error };
}
