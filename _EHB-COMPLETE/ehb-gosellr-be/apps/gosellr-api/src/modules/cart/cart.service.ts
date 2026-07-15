import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CartDocument, CartItem } from './cart.schema';

export interface AddToCartDto {
  product_id: string;
  product_name: string;
  product_image_url?: string;
  unit_price: number;
  quantity: number;
}

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  /** Read the typed item list off a cart row's Json column. */
  private itemsOf(cart: CartDocument): CartItem[] {
    return (cart.items as unknown as CartItem[]) ?? [];
  }

  private totalOf(items: CartItem[]): number {
    return items.reduce((sum, item) => sum + item.subtotal, 0);
  }

  async getOrCreate(userId: string): Promise<CartDocument> {
    let cart = await this.prisma.cart.findFirst({ where: { user_id: userId } });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { user_id: userId, items: [], total: 0 },
      });
    }
    return cart;
  }

  /** Persist a fresh item list + recomputed total. */
  private async persist(cartId: string, items: CartItem[]): Promise<CartDocument> {
    return this.prisma.cart.update({
      where: { id: cartId },
      data: {
        items: items as unknown as Prisma.InputJsonValue,
        total: this.totalOf(items),
      },
    });
  }

  async addItem(userId: string, dto: AddToCartDto): Promise<CartDocument> {
    const cart = await this.getOrCreate(userId);
    const items = this.itemsOf(cart);

    // Look up the product server-side so we record the authoritative owner_user_id
    // (and prevent clients from spoofing seller/price). Required for checkout
    // since an order can only target one seller — orders.createOrder reads
    // owner_user_id off the cart item.
    let product: { owner_user_id: string } | null = null;
    try {
      product = await this.prisma.product.findUnique({
        where: { id: dto.product_id },
        select: { owner_user_id: true },
      });
    } catch {
      product = null;
    }
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const existingIdx = items.findIndex(
      (i) => i.product_id === dto.product_id,
    );

    if (existingIdx >= 0) {
      items[existingIdx].quantity += dto.quantity;
      items[existingIdx].subtotal =
        items[existingIdx].unit_price * items[existingIdx].quantity;
      // Backfill owner_user_id on legacy items missing it
      if (!items[existingIdx].owner_user_id) {
        items[existingIdx].owner_user_id = product.owner_user_id;
      }
    } else {
      items.push({
        product_id: dto.product_id,
        owner_user_id: product.owner_user_id,
        product_name: dto.product_name,
        product_image_url: dto.product_image_url ?? null,
        unit_price: dto.unit_price,
        quantity: dto.quantity,
        subtotal: dto.unit_price * dto.quantity,
      });
    }
    return this.persist(cart.id, items);
  }

  async updateItemQuantity(
    userId: string,
    productId: string,
    quantity: number,
  ): Promise<CartDocument> {
    if (quantity < 1) throw new BadRequestException('Quantity must be at least 1');
    const cart = await this.getOrCreate(userId);
    const items = this.itemsOf(cart);
    const idx = items.findIndex((i) => i.product_id === productId);
    if (idx < 0) throw new NotFoundException('Item not in cart');
    items[idx].quantity = quantity;
    items[idx].subtotal = items[idx].unit_price * quantity;
    return this.persist(cart.id, items);
  }

  async removeItem(userId: string, productId: string): Promise<CartDocument> {
    const cart = await this.getOrCreate(userId);
    const items = this.itemsOf(cart).filter((i) => i.product_id !== productId);
    return this.persist(cart.id, items);
  }

  async clearCart(userId: string): Promise<void> {
    await this.prisma.cart.updateMany(
      {
        where: { user_id: userId },
        data: { items: [], total: 0 },
      },
    );
  }

  toPublic(cart: CartDocument) {
    const items = this.itemsOf(cart);
    return {
      id: cart.id,
      user_id: cart.user_id,
      items: items.map((i) => ({
        product_id: i.product_id,
        owner_user_id: i.owner_user_id ?? null,
        product_name: i.product_name,
        product_image_url: i.product_image_url,
        unit_price: i.unit_price,
        quantity: i.quantity,
        subtotal: i.subtotal,
      })),
      total: cart.total,
    };
  }
}
