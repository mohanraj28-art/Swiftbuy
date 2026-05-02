'use server';

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function requestReturn(orderId: string) {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  const user = await prisma.user.findUnique({
    where: { clerkId: userId }
  });

  if (!user) throw new Error('User not found');

  const order = await prisma.order.findUnique({
    where: { id: orderId }
  });

  if (!order || order.customerId !== user.id) {
    throw new Error('Order not found');
  }

  if (order.status !== 'delivered') {
    throw new Error('Only delivered orders can be returned');
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: 'return_requested' }
  });

  revalidatePath('/orders');
}
