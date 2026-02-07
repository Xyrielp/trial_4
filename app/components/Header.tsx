'use client';

export default function Header() {
  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className="text-secondary">JB & L</span> Motorbike Rental
          </div>
          <ul className="hidden md:flex space-x-8">
            <li><a href="#home" className="hover:text-secondary transition">Home</a></li>
            <li><a href="#bikes" className="hover:text-secondary transition">Motorbikes</a></li>
            <li><a href="#guidelines" className="hover:text-secondary transition">How to Book</a></li>
            <li><a href="#contact" className="hover:text-secondary transition">Contact</a></li>
          </ul>
          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
