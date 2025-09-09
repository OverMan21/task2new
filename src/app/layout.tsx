
import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ShopX • E‑Commerce',
  description: 'Next.js + PlanetScale + Prisma + Stripe starter',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <header className="border-b">
          <div className="container flex items-center justify-between py-4">
            <Link href="/" className="text-xl font-semibold">ShopX</Link>
            <nav className="flex gap-4">
              <Link href="/" className="hover:underline">Produse</Link>
              <Link href="/categories" className="hover:underline">Categorii</Link>
              <a href="https://planetscale.com/" target="_blank" className="hover:underline">PlanetScale</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t mt-12">
          <div className="container py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} ShopX. Build: Next.js • Prisma • PlanetScale • Stripe.
          </div>
        </footer>
      </body>
    </html>
  );
}
