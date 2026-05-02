'use server';

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function updateDeliveryStatus(orderId: string, status: string) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const deliveryPerson = await prisma.user.findUnique({ where: { clerkId: authData.userId } });
  if (!deliveryPerson || deliveryPerson.role !== 'delivery') throw new Error('Unauthorized: Delivery personnel only');

  await prisma.order.update({
    where: { 
      id: orderId,
      deliveryBoyId: deliveryPerson.id
    },
    data: { status }
  });

  revalidatePath('/delivery');
}

export async function updateDeliveryProfile(formData: FormData) {
  const authData = await auth();
  if (!authData.userId) throw new Error('Unauthorized');

  const phoneNumber = formData.get('phoneNumber') as string;
  const vehicleDetails = formData.get('vehicleDetails') as string;
  const isAvailable = formData.get('isAvailable') === 'on';

  await prisma.user.update({
    where: { clerkId: authData.userId },
    data: { 
      phoneNumber, 
      vehicleDetails, 
      isAvailable 
    }
  });

  revalidatePath('/delivery');
}
