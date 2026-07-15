'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Loader2, Upload, X } from 'lucide-react';
import { useFileUpload } from '@/lib/hooks/useFileUpload';
import { toast } from '@/components/ui/toaster';

interface Props {
  /** Current list of public image URLs. Parent owns this state. */
  value: string[];
  /** Called whenever the URL list changes (add / remove). */
  onChange: (urls: string[]) => void;
  /** Logical resource bucket — e.g. "products". */
  resource: string;
  /** Parent id for the upload (use 'temp' for new records that don't have an id yet). */
  resourceId: string;
  /** Max number of images. Defaults to 5. */
  max?: number;
  /** Disable while form is submitting. */
  disabled?: boolean;
}

/**
 * Drop-in image gallery uploader.
 *
 *   <ImageUploader
 *     value={watch('images') ?? []}
 *     onChange={(urls) => setValue('images', urls)}
 *     resource="products"
 *     resourceId="temp"
 *   />
 *
 * Each thumbnail shows a remove button. The "+ Add image" tile opens the
 * file picker, runs through useFileUpload, then pushes the public URL into
 * the value array.
 */
export function ImageUploader({
  value,
  onChange,
  resource,
  resourceId,
  max = 5,
  disabled = false,
}: Props) {
  const { upload, isUploading, progress } = useFileUpload();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  // Track per-slot uploading state so we can disable the "+" tile.
  const [busySlot, setBusySlot] = useState<number | null>(null);

  const canAddMore = value.length < max;

  async function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    // Reset input so the same file can be picked again later.
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Not an image',
        description: 'Please pick a JPG, PNG, WebP, or GIF file.',
        variant: 'destructive',
      });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'Too large',
        description: 'Max image size is 5 MB.',
        variant: 'destructive',
      });
      return;
    }

    const slotIdx = value.length;
    setBusySlot(slotIdx);
    try {
      const publicUrl = await upload(file, {
        kind: 'image',
        resource,
        resourceId,
      });
      onChange([...value, publicUrl]);
      toast({
        title: 'Uploaded',
        description: `Image ${slotIdx + 1} ready.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed';
      toast({ title: 'Upload failed', description: msg, variant: 'destructive' });
    } finally {
      setBusySlot(null);
    }
  }

  function removeAt(idx: number) {
    onChange(value.filter((_, i) => i !== idx));
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {/* Existing uploaded images */}
        {value.map((url, i) => (
          <div
            key={url}
            className="relative aspect-square overflow-hidden rounded-md border bg-muted"
          >
            {/* unoptimized: serve from cdn.ehb.world without Next/image proxy */}
            <Image
              src={url}
              alt={`Image ${i + 1}`}
              fill
              sizes="(max-width: 640px) 33vw, 20vw"
              className="object-cover"
              unoptimized
            />
            <button
              type="button"
              onClick={() => removeAt(i)}
              disabled={disabled}
              className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white hover:bg-black/80 disabled:opacity-50"
              aria-label={`Remove image ${i + 1}`}
            >
              <X className="h-3 w-3" />
            </button>
            <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 text-[10px] font-semibold text-white">
              {i + 1}
            </span>
          </div>
        ))}

        {/* Add-more tile */}
        {canAddMore && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled || isUploading}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-md border border-dashed bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
            aria-label="Add image"
          >
            {busySlot === value.length ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-[10px] font-medium">{progress}%</span>
              </>
            ) : (
              <>
                <Upload className="h-5 w-5" />
                <span className="text-[10px] font-medium">Add image</span>
              </>
            )}
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={handleFileSelected}
        disabled={disabled || isUploading}
      />

      <p className="text-xs text-muted-foreground">
        {value.length} / {max} images · JPG / PNG / WebP / GIF · max 5 MB each
      </p>
    </div>
  );
}
