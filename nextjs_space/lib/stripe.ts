
import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-09-30.clover',
  typescript: true,
});

export const STRIPE_PLANS = {
  FREE: {
    name: 'Free',
    price: 0,
    features: [
      'Access to Domain 1: Security & Risk Management',
      'Basic gamification features',
      'Track your progress',
      'Community support',
    ],
  },
  PREMIUM: {
    name: 'Premium',
    priceId: 'price_1234567890', // Replace with actual Stripe Price ID in test mode
    price: 29.99,
    features: [
      'Access to all 8 CISSP domains',
      'Advanced spaced repetition algorithm',
      'All 5 AI mentor avatars',
      'Unlimited practice exercises',
      'Achievement badges and rewards',
      'Priority support',
      'Progress analytics',
    ],
  },
};

export async function createCheckoutSession({
  userId,
  userEmail,
  priceId,
  successPath = '/profile',
  cancelPath = '/profile',
  origin,
}: {
  userId: string;
  userEmail: string;
  priceId: string;
  successPath?: string;
  cancelPath?: string;
  origin: string;
}) {
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${origin}${successPath}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${cancelPath}`,
    customer_email: userEmail,
    metadata: {
      userId,
    },
    subscription_data: {
      metadata: {
        userId,
      },
    },
  });

  return session;
}

export async function createPortalSession({
  customerId,
  returnPath = '/profile',
  origin,
}: {
  customerId: string;
  returnPath?: string;
  origin: string;
}) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${origin}${returnPath}`,
  });

  return session;
}
