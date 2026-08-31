import Link from 'next/link';
export function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight text-blue-600">STUDIO<span className="text-gray-900">.</span></Link>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
          <Link href="/hizmetler">Hizmetler</Link><Link href="/projeler">Projeler</Link><Link href="/galeri">Galeri</Link><Link href="/hakkimizda">Hakkımızda</Link>
          <Link href="/iletisim" className="bg-blue-600 text-white px-4 py-2 rounded-full">İletişime Geç</Link>
        </div>
      </div>
    </nav>
  );
}
export function Footer() { return <footer className="bg-gray-900 text-gray-400 py-12 mt-20 border-t border-gray-800"><div className="max-w-7xl mx-auto px-6"><p>© {new Date().getFullYear()} STUDIO. Tüm Hakları Saklıdır.</p></div></footer>; }