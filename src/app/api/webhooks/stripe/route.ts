import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import prisma from '@/lib/prisma';
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-01-27' as any,
});

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get('stripe-signature') as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const { userId, items, shippingAddress } = session.metadata || {};

    if (userId && items) {
      const parsedItems = JSON.parse(items);
      const dbUser = await prisma.user.findUnique({ where: { clerkId: userId } });

      if (dbUser) {
        // Create order
        const order = await prisma.order.create({
          data: {
            customerId: dbUser.id,
            totalAmount: session.amount_total ? session.amount_total / 100 : 0,
            status: 'processing',
            shippingAddress: shippingAddress as string,
            items: {
              create: await Promise.all(parsedItems.map(async (item: any) => {
                const product = await prisma.product.findUnique({ where: { id: item.id } });
                return {
                  productId: item.id,
                  quantity: item.qty,
                  price: product?.price || 0,
                };
              })),
            },
          },
        });

        // Update stock
        for (const item of parsedItems) {
          await prisma.product.update({
            where: { id: item.id },
            data: { stock: { decrement: item.qty } },
          });
        }
      }
    }
  }

  return NextResponse.json({ received: true });
}
