'use client';

import Link from 'next/link';
import { Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
        <div className="max-w-sm">
          <Link href="/" className="font-serif text-3xl tracking-widest uppercase mb-6 block">
            Lens & Light
          </Link>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            Specializing in editorial, portrait, and wedding photography. Based in New York, available worldwide.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/50 hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-white/50 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="mailto:hello@example.com" className="text-white/50 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="flex gap-16 md:gap-32">
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <Link href="#portfolio" className="text-sm text-white/70 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-sm text-white/70 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-sm text-white/70 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#booking" className="text-sm text-white/70 hover:text-white transition-colors">
                  Booking
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6">Legal</h4>
            <ul className="space-y-4">
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10 text-xs text-white/40 uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Lens & Light. All rights reserved.</p>
        <p>Designed with precision.</p>
      </div>
    </footer>
  );
}
