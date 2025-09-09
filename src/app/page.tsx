
import { prisma } from "../lib/prisma";


import ProductCard from '../components/ProductCard';

export default async function Home() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-8">
      <section className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold">Bun venit la ShopX</h1>
        <p className="text-gray-600">Exemplu e‑commerce cu Next.js, PlanetScale, Prisma și Stripe.</p>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.id} product={p as any} />)}
      </section>
    </div>
  );
}
