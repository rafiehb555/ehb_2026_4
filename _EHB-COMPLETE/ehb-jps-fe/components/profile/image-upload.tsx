'use client';

import { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useFileUpload } from '@/lib/hooks/useFileUpload';

interface ImageUploadProps {
  label: string;
  hint?: string;
  /** Public R2 URL (https://cdn.ehb.world/...) of the uploaded image. */
  value: string | null;
  onChange: (url: string | null) => void;
  required?: boolean;
  error?: string;
  resource?: string;
  resourceId?: string;
}

export function ImageUpload({
  label,
  hint,
  value,
  onChange,
  required,
  error,
  resource = 'cnic',
  resourceId = 'draft',
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { upload, isUploading, progress, error: uploadError } = useFileUpload();
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setLocalError(null);
    if (!file.type.startsWith('image/')) {
      setLocalError('Please pick a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLocalError('Max image size is 5 MB.');
      return;
    }
    try {
      const publicUrl = await upload(file, { kind: 'image', resource, resourceId });
      onChange(publicUrl);
    } catch {
      // useFileUpload already exposes uploadError
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  const imageUrl = value;
  const shownError = error ?? localError ?? uploadError;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{hint}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleInputChange}
      />

      {imageUrl ? (
        // Natural aspect (like PSS) — the box wraps the image, so there is no
        // empty letterbox space around it.
        <div className="relative w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl} alt={label} className="block h-auto w-full" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-gray-900 shadow border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="flex flex-col items-center justify-center gap-2 w-full h-36 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:border-teal-400 dark:hover:border-teal-500 hover:bg-teal-50 dark:hover:bg-teal-950/40 cursor-pointer transition-colors"
        >
          {isUploading ? (
            <>
              <Loader2 className="h-6 w-6 text-teal-500 animate-spin" />
              <p className="text-xs text-teal-500">Uploading… {progress}%</p>
            </>
          ) : (
            <>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500">
                {value === null ? <Upload className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Click or drag &amp; drop to upload</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">JPEG · PNG · WebP · max 5 MB</p>
            </>
          )}
        </div>
      )}

      {shownError && <p className="text-xs text-red-500 mt-1">{shownError}</p>}
    </div>
  );
}
