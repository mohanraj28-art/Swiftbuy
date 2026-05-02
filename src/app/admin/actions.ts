'use server';

import prisma from '@/lib/prisma';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function updateUserRole(userId: string, role: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const admin = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!admin || admin.role !== 'admin') throw new Error('Unauthorized: Admin only');

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('User not found');

  // Update Clerk metadata
  const client = await clerkClient();
  await client.users.updateUserMetadata(user.clerkId, {
    publicMetadata: { role }
  });

  // Update local database
  await prisma.user.update({
    where: { id: userId },
    data: { role }
  });

  revalidatePath('/admin');
}

export async function toggleUserStatus(userId: string, currentStatus: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const admin = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!admin || admin.role !== 'admin') throw new Error('Unauthorized: Admin only');

  const newStatus = currentStatus === 'active' ? 'suspended' : 'active';

  await prisma.user.update({
    where: { id: userId },
    data: { status: newStatus }
  });

  revalidatePath('/admin');
}

export async function toggleProductApproval(productId: string, currentApproval: boolean) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const admin = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!admin || admin.role !== 'admin') throw new Error('Unauthorized: Admin only');

  await prisma.product.update({
    where: { id: productId },
    data: { isApproved: !currentApproval }
  });

  revalidatePath('/admin');
}

export async function deleteProductByAdmin(productId: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const admin = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!admin || admin.role !== 'admin') throw new Error('Unauthorized: Admin only');

  await prisma.product.delete({ where: { id: productId } });

  revalidatePath('/admin');
}

export async function updateSystemSettings(data: { platformFee: number, siteName: string }) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const admin = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!admin || admin.role !== 'admin') throw new Error('Unauthorized: Admin only');

  await prisma.systemSettings.upsert({
    where: { id: 'global' },
    update: data,
    create: { id: 'global', ...data }
  });

  revalidatePath('/admin');
}
