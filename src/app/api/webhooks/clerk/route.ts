import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent, clerkClient } from '@clerk/nextjs/server';
import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    return NextResponse.json({ message: 'No webhook secret' }, { status: 500 });
  }

  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return NextResponse.json({ message: 'Error occured -- no svix headers' }, { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return NextResponse.json({ message: 'Error occured' }, { status: 400 });
  }

  const { id } = evt.data;
  const eventType = evt.type;

  if (eventType === 'user.created') {
    const { email_addresses, first_name, last_name } = evt.data;
    const email = email_addresses[0]?.email_address;
    
    // Assign default role in clerk if it doesn't exist
    const client = await clerkClient();
    await client.users.updateUserMetadata(id as string, {
      publicMetadata: {
        role: 'customer'
      }
    });

    await prisma.user.create({
      data: {
        clerkId: id as string,
        email,
        name: `${first_name || ''} ${last_name || ''}`.trim(),
        role: 'customer'
      }
    });
  }

  if (eventType === 'user.updated') {
    const { public_metadata } = evt.data;
    if (public_metadata?.role) {
      await prisma.user.update({
        where: { clerkId: id as string },
        data: { role: public_metadata.role as string }
      });
    }
  }

  if (eventType === 'user.deleted') {
    await prisma.user.delete({
      where: { clerkId: id as string }
    });
  }

  return NextResponse.json({ message: 'Success' }, { status: 200 });
}
