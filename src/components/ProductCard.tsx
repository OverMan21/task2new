
'use client';
import Image from 'next/image';
import { useState } from 'react';
import { formatCents } from "../lib/money";


type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  priceCents: number;
  currency: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const [loading, setLoading] = useState(false);

  const buyNow = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [{
            name: product.name,
            amount: product.priceCents,
            currency: product.currency || 'usd',
            image: product.imageUrl,
            quantity: 1
          }]
        })
      });
      if (!res.ok) throw new Error('Checkout failed');
      const data = await res.json();
      window.location.href = data.url;
    } catch (e) {
      alert('Eroare la checkout. Verifică cheile Stripe.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card flex flex-col gap-3">
      <div className="relative w-full h-56 overflow-hidden rounded-xl bg-gray-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-semibold">{formatCents(product.priceCents, product.currency)}</span>
        <button onClick={buyNow} disabled={loading} className="btn">
          {loading ? 'Se procesează…' : 'Cumpără acum'}
        </button>
      </div>
    </div>
  );
}
