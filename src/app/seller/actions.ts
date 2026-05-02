'use server';

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function addProduct(formData: FormData) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const dbUser = await prisma.user.findUnique({ where: { clerkId: authData.userId }});
  if (!dbUser || (dbUser.role !== 'seller' && dbUser.role !== 'admin')) {
    throw new Error('Unauthorized: You must be a seller or admin to add products.');
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const price = parseFloat(formData.get('price') as string);
  const discountPrice = formData.get('discountPrice') ? parseFloat(formData.get('discountPrice') as string) : null;
  const stock = parseInt(formData.get('stock') as string, 10);
  const lowStockThreshold = parseInt(formData.get('lowStockThreshold') as string, 10) || 5;
  const imageUrl = formData.get('imageUrl') as string;
  const categoryId = formData.get('categoryId') as string;

  try {
    await prisma.product.create({
      data: {
        title,
        description,
        price,
        discountPrice,
        stock,
        lowStockThreshold,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
        sellerId: dbUser.id,
        categoryId: categoryId || null,
      }
    });

    revalidatePath('/seller');
    revalidatePath('/shop');
    return { success: true };
  } catch (error: any) {
    console.error('Failed to create product:', error);
    throw new Error(`Failed to create product: ${error.message}`);
  }
}

export async function updateProduct(productId: string, formData: FormData) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const dbUser = await prisma.user.findUnique({ where: { clerkId: authData.userId }});
  if (!dbUser) throw new Error('User not found');

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.sellerId !== dbUser.id) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const price = parseFloat(formData.get('price') as string);
  const discountPrice = formData.get('discountPrice') ? parseFloat(formData.get('discountPrice') as string) : null;
  const stock = parseInt(formData.get('stock') as string, 10);
  const lowStockThreshold = parseInt(formData.get('lowStockThreshold') as string, 10) || 5;
  const imageUrl = formData.get('imageUrl') as string;
  const categoryId = formData.get('categoryId') as string;

  await prisma.product.update({
    where: { id: productId },
    data: { 
      title, 
      description, 
      price, 
      discountPrice, 
      stock, 
      lowStockThreshold, 
      imageUrl,
      categoryId: categoryId || null
    }
  });

  revalidatePath('/seller');
  revalidatePath('/shop');
}

export async function updateSellerProfile(formData: FormData) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const businessName = formData.get('businessName') as string;
  const businessAddress = formData.get('businessAddress') as string;
  const gstNumber = formData.get('gstNumber') as string;
  const bankAccount = formData.get('bankAccount') as string;

  await prisma.user.update({
    where: { clerkId: authData.userId },
    data: {
      businessName,
      businessAddress,
      gstNumber,
      bankAccount
    }
  });

  revalidatePath('/seller');
}

export async function updateOrderStatus(orderId: string, status: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  // Verify the seller has at least one item in this order
  const seller = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!seller) throw new Error('Seller not found');

  const orderItems = await prisma.orderItem.findMany({
    where: {
      orderId,
      product: { sellerId: seller.id }
    }
  });

  if (orderItems.length === 0) throw new Error('Unauthorized: No items from this seller in the order');

  await prisma.order.update({
    where: { id: orderId },
    data: { status }
  });

  revalidatePath('/seller');
}

export async function deleteProduct(productId: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const dbUser = await prisma.user.findUnique({ where: { clerkId: authData.userId }});
  if (!dbUser) throw new Error('User not found');

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.sellerId !== dbUser.id) throw new Error('Unauthorized');

  await prisma.product.delete({ where: { id: productId } });

  revalidatePath('/seller');
  revalidatePath('/shop');
}
