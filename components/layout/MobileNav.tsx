'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/propiedades', label: 'Propiedades' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-neutral-200">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <span className="font-bold text-primary">Inmobiliaria</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-lg font-medium transition-colors',
                      pathname === link.href
                        ? 'bg-primary-50 text-primary'
                        : 'text-neutral-700 hover:bg-neutral-50'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Quick Actions */}
            <div className="mt-8 space-y-3">
              <Link
                href="/propiedades?operation=venta"
                onClick={onClose}
                className="block px-4 py-3 rounded-lg bg-neutral-50 text-neutral-700 font-medium hover:bg-neutral-100 transition-colors"
              >
                Comprar Propiedad
              </Link>
              <Link
                href="/propiedades?operation=arriendo"
                onClick={onClose}
                className="block px-4 py-3 rounded-lg bg-neutral-50 text-neutral-700 font-medium hover:bg-neutral-100 transition-colors"
              >
                Arrendar Propiedad
              </Link>
            </div>
          </nav>

          {/* Contact CTA */}
          <div className="p-4 border-t border-neutral-200">
            <Link
              href="/contacto"
              onClick={onClose}
              className="block w-full px-4 py-3 text-center rounded-lg bg-primary text-white font-medium hover:bg-primary-600 transition-colors"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
