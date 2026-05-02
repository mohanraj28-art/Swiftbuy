'use server';

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function addReview(productId: string, rating: number, comment: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const user = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!user) throw new Error('User not found');

  await prisma.review.create({
    data: {
      productId,
      userId: user.id,
      rating,
      comment
    }
  });

  // Update average rating
  const allReviews = await prisma.review.findMany({ where: { productId } });
  const avg = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;

  await prisma.product.update({
    where: { id: productId },
    data: { averageRating: avg }
  });

  revalidatePath(`/products/${productId}`);
}

export async function updateCustomerProfile(formData: FormData) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;

  await prisma.user.update({
    where: { clerkId: authData.userId },
    data: { name, email }
  });

  revalidatePath('/profile');
}

export async function cancelOrder(orderId: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const user = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!user) throw new Error('User not found');

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.customerId !== user.id) throw new Error('Unauthorized');

  if (order.status !== 'pending') throw new Error('Order cannot be cancelled after processing');

  await prisma.order.update({
    where: { id: orderId },
    data: { status: 'cancelled' }
  });

  revalidatePath('/orders');
}
