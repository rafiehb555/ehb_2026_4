import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class WishlistService {
  constructor(private readonly prisma: PrismaService) {}

  /** All saved products for the current user, with full product details. */
  async list(userId: string) {
    const rows = await this.prisma.wishlistItem.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
    });

    if (rows.length === 0) return { data: [], total: 0 };

    const productIds = rows.map((r) => r.product_id);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds }, is_active: true },
    });

    return { data: products, total: products.length };
  }

  /** Returns just the product_ids the user has saved (cheap lookup). */
  async listIds(userId: string): Promise<string[]> {
    const rows = await this.prisma.wishlistItem.findMany({
      where: { user_id: userId },
      select: { product_id: true },
    });
    return rows.map((r) => r.product_id);
  }

  async add(userId: string, productId: string) {
    let product: { id: string } | null = null;
    try {
      product = await this.prisma.product.findUnique({
        where: { id: productId },
        select: { id: true },
      });
    } catch {
      product = null;
    }
    if (!product) throw new NotFoundException('Product not found');

    await this.prisma.wishlistItem.upsert({
      where: { user_id_product_id: { user_id: userId, product_id: productId } },
      create: { user_id: userId, product_id: productId },
      update: {},
    });

    return { ok: true, product_id: productId };
  }

  async remove(userId: string, productId: string) {
    await this.prisma.wishlistItem.deleteMany({
      where: { user_id: userId, product_id: productId },
    });
    return { ok: true, product_id: productId };
  }
}
