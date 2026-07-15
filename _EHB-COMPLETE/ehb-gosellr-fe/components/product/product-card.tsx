'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { formatPrice } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Package, Heart } from 'lucide-react';
import { VerificationBadge } from '@/components/product/verification-badge';
import { handleImgError } from '@/lib/utils/image-fallback';
import { toast } from '@/components/ui/toaster';
import type { RootState } from '@/lib/store';
import type { Product } from '@/lib/store/api/products.api';
import {
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useGetWishlistIdsQuery,
} from '@/lib/store/api/wishlist.api';

interface ProductCardProps {
  product: Product;
  href?: string;
}

export function ProductCard({ product, href }: ProductCardProps) {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((s: RootState) => s.auth);
  const imgSrc = product.images?.[0] ?? null;

  // Wishlist is a buyer-only feature; only fetch saved state for buyers.
  const isBuyer = isAuthenticated && user?.role === 'buyer';
  const { data: wishlistIds } = useGetWishlistIdsQuery(undefined, { skip: !isBuyer });
  const [addToWishlist, addState] = useAddToWishlistMutation();
  const [removeFromWishlist, removeState] = useRemoveFromWishlistMutation();

  const liked = !!wishlistIds?.data?.includes(product.id);
  const [optimistic, setOptimistic] = useState<boolean | null>(null);
  const isLiked = optimistic ?? liked;
  const isPending = addState.isLoading || removeState.isLoading;

  const handleHeart = async (e: React.MouseEvent) => {
    // The card is wrapped in a <Link>; stop the click from navigating.
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) { router.push('/login'); return; }
    if (user?.role !== 'buyer') {
      toast({ title: 'Switch to Buyer mode', description: 'Only buyers can save items to a wishlist.' });
      return;
    }
    const next = !isLiked;
    setOptimistic(next);
    try {
      if (next) await addToWishlist(product.id).unwrap();
      else await removeFromWishlist(product.id).unwrap();
    } catch {
      setOptimistic(null);
      toast({ title: 'Couldn’t update wishlist', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setTimeout(() => setOptimistic(null), 400);
    }
  };

  return (
    <Link href={href ?? `/browse/${product.id}`} className="group block">
      <Card className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden border-border">
        <div className="relative h-48 bg-surface-alt flex items-center justify-center overflow-hidden">
          {imgSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgSrc} alt={product.title} onError={handleImgError} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <Package className="h-10 w-10 text-muted-foreground opacity-40" />
          )}
          <VerificationBadge status={product.sq_status} className="absolute top-2 left-2" />

          {/* Wishlist heart — top-right. Wired to the real wishlist API with an
              optimistic toggle (reverts + toasts on failure). */}
          <button
            type="button"
            onClick={handleHeart}
            disabled={isPending}
            aria-label={isLiked ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={isLiked}
            className="absolute top-2 right-2 w-8 h-8 rounded-pill bg-white/90 hover:bg-white border border-border flex items-center justify-center shadow-xs transition-colors disabled:opacity-60"
          >
            <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'fill-destructive text-destructive' : 'text-muted-foreground'}`} />
          </button>
        </div>
        <CardContent className="p-3.5 space-y-1">
          <p className="font-medium text-sm line-clamp-2 text-foreground">{product.title}</p>
          <p className="text-xs text-muted-foreground">{product.category}</p>
          <p className="text-base font-bold text-foreground pt-1">{formatPrice(product.price)}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
