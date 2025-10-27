
import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/db';
import Stripe from 'stripe';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

async function buffer(readable: ReadableStream<Uint8Array>) {
  const chunks: Uint8Array[] = [];
  const reader = readable.getReader();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
  }

  return Buffer.concat(chunks);
}

export async function POST(req: NextRequest) {
  try {
    const body = await buffer(req.body!);
    const sig = headers().get('stripe-signature') || '';

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;

        if (!userId) {
          console.error('No userId in session metadata');
          break;
        }

        // Update user subscription
        const subscriptionEnd = new Date();
        subscriptionEnd.setMonth(subscriptionEnd.getMonth() + 1); // 1 month subscription

        await prisma.user.update({
          where: { id: userId },
          data: {
            subscriptionTier: 'pro',
            subscriptionEnds: subscriptionEnd,
          },
        });

        console.log(`User ${userId} upgraded to pro`);
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        const userId = subscription.metadata?.userId;

        if (!userId) {
          console.error('No userId in subscription metadata');
          break;
        }

        // Update subscription status
        const isActive = subscription.status === 'active';
        const currentPeriodEnd = (subscription as any).current_period_end;
        const subscriptionEnd = currentPeriodEnd ? new Date(currentPeriodEnd * 1000) : new Date();

        await prisma.user.update({
          where: { id: userId },
          data: {
            subscriptionTier: isActive ? 'pro' : 'free',
            subscriptionEnds: subscriptionEnd,
          },
        });

        console.log(`User ${userId} subscription updated`);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const userId = subscription.metadata?.userId;

        if (!userId) {
          console.error('No userId in subscription metadata');
          break;
        }

        // Downgrade to free tier
        await prisma.user.update({
          where: { id: userId },
          data: {
            subscriptionTier: 'free',
            subscriptionEnds: null,
          },
        });

        console.log(`User ${userId} subscription canceled`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
