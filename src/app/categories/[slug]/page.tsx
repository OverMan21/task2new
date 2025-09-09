
import { prisma } from '@/src/lib/prisma';
import ProductCard from '@/src/components/ProductCard';
import { notFound } from 'next/navigation';

export default async function CategoryDetail({ params }: { params: { slug: string }}) {
  const category = await prisma.category.findUnique({ where: { slug: params.slug } });
  if (!category) return notFound();

  const products = await prisma.product.findMany({ where: { categoryId: category.id } });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Categoria: {category.name}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.id} product={p as any} />)}
      </div>
    </div>
  );
}
