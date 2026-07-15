'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useCreateProductMutation } from '@/lib/store/api/products.api';
import { useGetLinkedJpsProfileQuery } from '@/lib/store/api/store.api';
import { toast } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PRODUCT_CATEGORIES } from '@/lib/utils';
import { ArrowLeft, ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { ImageUploader } from '@/components/upload/ImageUploader';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  price: z.coerce.number().min(1, 'Price must be at least 1'),
  category: z.string().min(1, 'Category is required'),
  images: z.array(z.string().url('Must be a valid URL')).max(5).default([]),
  stock: z.coerce.number().min(0).default(0),
});

type FormValues = z.infer<typeof schema>;

export default function NewProductPage() {
  const router = useRouter();
  const [createProduct, { isLoading }] = useCreateProductMutation();

  // A linked JPS profile is REQUIRED to upload products: sellers with no profile
  // attached are blocked (prompted to attach one) until they link it. The
  // endpoint returns null when nothing is linked, so `profileAttached` cleanly
  // distinguishes "no profile" from a transient fetch error.
  const {
    data: jpsProfile,
    isLoading: profileLoading,
    isError: profileError,
    error: profileErr,
    refetch: refetchProfile,
  } = useGetLinkedJpsProfileQuery();
  const profileAttached = !!jpsProfile;
  const profileVerified = jpsProfile?.status === 'approved';

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { images: [], stock: 0, category: '' },
  });

  const images = watch('images') ?? [];

  const onSubmit = async (data: FormValues) => {
    try {
      const product = await createProduct({ ...data, images: images.filter(Boolean) }).unwrap();
      toast({ title: 'Product created!', description: 'Now you can submit it for SQ approval.' });
      router.push(`/dashboard/products/${product.id}`);
    } catch (err: unknown) {
      const e = err as {
        status?: number;
        data?: { error?: string; message?: string; next?: string };
      };
      toast({
        title: 'Error',
        description: e?.data?.message ?? 'Failed to create product',
        variant: 'destructive',
      });
    }
  };

  const header = (
    <div className="flex items-center gap-2">
      <Link href="/dashboard/products">
        <Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4 mr-1" />Back</Button>
      </Link>
      <h1 className="text-2xl font-bold">Add New Product</h1>
    </div>
  );

  // Soft, non-blocking JPS banner. Shown only when the profile is missing or
  // not yet verified — verified sellers don't see it at all. Either branch
  // links to /dashboard/jps-profile so the seller can upgrade later without
  // blocking the upload flow now.
  const jpsBanner =
    !profileAttached || !profileVerified ? (
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="py-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium text-amber-900">
              {!profileAttached
                ? 'Heads up: no JPS profile linked yet'
                : `Your JPS profile is ${jpsProfile?.status ?? 'pending'} — not verified yet`}
            </p>
            <p className="text-xs text-amber-800">
              You can still upload products. Verified profiles unlock the owner
              identity card on the public product page and SQ badges on listings.
            </p>
          </div>
          <Link href="/dashboard/jps-profile" className="shrink-0">
            <Button variant="outline" size="sm" className="border-amber-300">
              {!profileAttached ? 'Attach profile' : 'View status'}
            </Button>
          </Link>
        </CardContent>
      </Card>
    ) : null;

  // Blocking prompt shown when NO JPS profile is attached — replaces the form.
  const blockedPrompt = (
    <Card className="border-amber-200 bg-amber-50/60">
      <CardContent className="py-12 px-6 flex flex-col items-center text-center gap-4">
        <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <div className="space-y-1.5 max-w-md">
          <h2 className="text-lg font-bold text-foreground">Attach a JPS profile to start selling</h2>
          <p className="text-sm text-muted-foreground">
            You need a JPS (Jobs Platform &amp; Skills) profile linked to your store before you can
            list products. It confirms your identity and unlocks SQ verification for your listings.
          </p>
        </div>
        <Link href="/dashboard/jps-profile">
          <Button className="gap-2">
            <ShieldCheck className="w-4 h-4" /> Attach JPS profile
          </Button>
        </Link>
      </CardContent>
    </Card>
  );

  // While we don't yet know the profile status, don't flash the form or the block.
  if (profileLoading) {
    return (
      <div className="max-w-2xl space-y-4">
        {header}
        <div className="flex items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin mr-2" /> Checking your seller profile…
        </div>
      </div>
    );
  }

  // Transient fetch failure — offer a retry instead of wrongly blocking (the
  // endpoint returns null, not an error, when there genuinely is no profile).
  if (profileError && !jpsProfile) {
    return (
      <div className="max-w-2xl space-y-4">
        {header}
        <ErrorState
          title="Couldn’t load your seller profile"
          message={getErrorMessage(profileErr)}
          onRetry={refetchProfile}
        />
      </div>
    );
  }

  // No JPS profile linked → hard-block uploading.
  if (!profileAttached) {
    return (
      <div className="max-w-2xl space-y-4">
        {header}
        {blockedPrompt}
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-4">
      {header}

      {jpsBanner}

      <Card>
        <CardHeader><CardTitle>Product Details</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <Label>Title *</Label>
              <Input placeholder="Product title" {...register('title')} />
              {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-1">
              <Label>Description *</Label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                placeholder="Detailed product description (min 20 characters)"
                {...register('description')}
              />
              {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Price (PKR) *</Label>
                <Input type="number" min="0" placeholder="85000" {...register('price')} />
                {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
              </div>
              <div className="space-y-1">
                <Label>Stock</Label>
                <Input type="number" min="0" placeholder="0" {...register('stock')} />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Category *</Label>
              <Select onValueChange={(v) => setValue('category', v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {PRODUCT_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Product Images *</Label>
              <ImageUploader
                value={images}
                onChange={(urls) => setValue('images', urls, { shouldValidate: true })}
                resource="products"
                // We don't have a product id yet — bucket files under "draft".
                // After the product is created we could optionally move/rename
                // these objects, but R2 keys are stored on the product so it
                // doesn't matter where they sit.
                resourceId="draft"
                max={5}
                disabled={isLoading}
              />
              {errors.images && (
                <p className="text-xs text-destructive">
                  {errors.images.message ?? 'Add at least one image'}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Product'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
