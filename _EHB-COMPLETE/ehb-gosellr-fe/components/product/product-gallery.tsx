'use client';

import { useState } from 'react';
import { Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { handleImgError } from '@/lib/utils/image-fallback';

interface ProductGalleryProps {
  images: string[];
  title: string;
  /** Optional overlay (e.g. a verification badge) shown on the main image. */
  badge?: React.ReactNode;
}

/**
 * Product image gallery: a large main image with a clickable thumbnail
 * strip directly beneath it. Selecting a thumbnail swaps the main image.
 *
 * Pure client-side state over images already present in the product payload
 * (no extra fetches), so it stays cheap at any scale.
 */
export function ProductGallery({ images, title, badge }: ProductGalleryProps) {
  const valid = (images ?? []).filter(Boolean);
  const [active, setActive] = useState(0);

  if (valid.length === 0) {
    return (
      <div className="rounded-lg overflow-hidden bg-surface-alt h-80 flex items-center justify-center">
        <Package className="h-16 w-16 text-muted-foreground" />
      </div>
    );
  }

  const main = valid[Math.min(active, valid.length - 1)];

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative rounded-lg overflow-hidden bg-surface-alt h-80 flex items-center justify-center">
        {badge && <div className="absolute top-2 left-2 z-10">{badge}</div>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={main} alt={title} onError={handleImgError} className="h-full w-full object-cover" />
      </div>

      {/* Thumbnail carousel */}
      {valid.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {valid.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
              className={cn(
                'h-16 w-16 rounded-md overflow-hidden border-2 transition-colors',
                i === active ? 'border-accent' : 'border-border hover:border-accent/50',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`${title} ${i + 1}`} onError={handleImgError} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
