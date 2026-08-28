import { Navbar, Footer } from '@/components/site';
import Link from 'next/link';
export default async function HomePage() {
  return (
    <>
      <Navbar /><main className="pt-16"><section className="max-w-7xl mx-auto px-6 pt-24 text-center">
      <h1 className="text-5xl font-extrabold">Fikirlerinizi Dijital Dünyada <span className="text-blue-600">Büyütüyoruz</span></h1>
      <p className="mt-6 text-lg text-gray-600">Kreatif projeler tasarlıyoruz.</p></section></main><Footer />
    </>
  );
}