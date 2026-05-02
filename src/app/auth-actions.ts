'use server';

import { clerkClient } from '@clerk/nextjs/server';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function selectRoleAndLogin(formData: FormData) {
  const role = formData.get('role') as string;
  const email = formData.get('email') as string;

  // Since we are using Clerk, we'd normally get the current user.
  // For this "Simulation/Mock" login, we'll assume the user is already authenticated
  // and we just want to update their role for this session/account.
  
  // In a real app, you'd find the user by email or use auth()
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (user) {
    // 1. Update Clerk Metadata
    const client = await clerkClient();
    await client.users.updateUserMetadata(user.clerkId, {
      publicMetadata: { role }
    });

    // 2. Update Local DB
    await prisma.user.update({
      where: { id: user.id },
      data: { role }
    });

    revalidatePath('/');
    
    // Redirect based on role
    if (role === 'admin') redirect('/admin');
    if (role === 'seller') redirect('/seller');
    if (role === 'delivery') redirect('/delivery');
    redirect('/shop');
  }

  return { error: 'User not found. Please sign up first.' };
}
