
import { prisma } from '@/src/lib/prisma';
import Link from 'next/link';

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Categorii</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map(c => (
          <li key={c.id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-gray-500">/{c.slug}</div>
              </div>
              <Link href={`/categories/${c.slug}`} className="btn">Vezi</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
