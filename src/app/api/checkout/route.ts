
import { NextResponse } from 'next/server';
import { stripe } from '../../../lib/stripe';


type Item = {
  name: string;
  amount: number; // cents
  currency: string; // 'usd' etc
  quantity: number;
  image?: string;
};

export async function POST(req: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return new NextResponse('Stripe secret key missing', { status: 400 });
  }
  const { items } = (await req.json()) as { items: Item[] };
  if (!Array.isArray(items) || items.length === 0) {
    return new NextResponse('No items', { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: items.map(i => ({
      price_data: {
        currency: i.currency || 'usd',
        product_data: {
          name: i.name,
          images: i.image ? [i.image] : []
        },
        unit_amount: i.amount
      },
      quantity: i.quantity || 1
    })),
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`
  });

  return NextResponse.json({ id: session.id, url: session.url });
}
