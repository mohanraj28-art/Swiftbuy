'use server';

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function addToCartAction(productId: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  let user = await prisma.user.findUnique({
    where: { clerkId: authData.userId },
    include: { cart: true }
  });

  if (!user) throw new Error('User not found');

  // Ensure cart exists
  let cart = user.cart;
  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId: user.id }
    });
  }

  // Check if item already in cart
  const existingItem = await prisma.cartItem.findFirst({
    where: {
      cartId: cart.id,
      productId: productId
    }
  });

  if (existingItem) {
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + 1 }
    });
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: productId,
        quantity: 1
      }
    });
  }

  revalidatePath('/cart');
  revalidatePath('/shop');
}

export async function updateCartQuantity(itemId: string, quantity: number) {
  if (quantity < 1) {
    await prisma.cartItem.delete({ where: { id: itemId } });
  } else {
    await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity }
    });
  }
  revalidatePath('/cart');
}

export async function removeFromCart(itemId: string) {
  await prisma.cartItem.delete({ where: { id: itemId } });
  revalidatePath('/cart');
}
