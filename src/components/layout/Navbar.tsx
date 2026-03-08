import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
              <span className="font-bold text-xl">+</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-primary-dark">CARE &apos;N&apos; CURE</span>
              <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">Clinic & Diagnostics</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
          <Link href="/reviews" className="text-sm font-medium hover:text-primary transition-colors">Reviews</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4">
          <a href="tel:06303686770" className="hidden lg:flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
            <Phone className="h-4 w-4" />
            <span>063036 86770</span>
          </a>
          <Link href="/contact#appointment" className="hidden md:flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-green-700 transition-colors">
            Book Appointment
          </Link>

          {/* Mobile Menu Toggle (Minimal implementation for now) */}
          <button className="md:hidden p-2 rounded-md bg-gray-100 text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
