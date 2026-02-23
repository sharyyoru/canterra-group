'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { FourCsIcon } from '../icons/FourCsIcon';

interface NavigationProps {
  variant?: 'group' | 'properties' | 'management';
}

export function Navigation({ variant = 'group' }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const getNavLinks = () => {
    switch (variant) {
      case 'properties':
        return [
          { href: '/properties', label: 'Home' },
          { href: '/properties/search', label: 'Search Properties' },
          { href: '/properties/residential', label: 'Residential' },
          { href: '/properties/commercial', label: 'Commercial' },
          { href: '/properties/team', label: 'Our Team' },
          { href: '/properties/contact', label: 'Contact' },
        ];
      case 'management':
        return [
          { href: '/management', label: 'Home' },
          { href: '/management/about', label: 'About Us' },
          { href: '/management/services', label: 'Services' },
          { href: '/management/projects', label: 'Our Projects' },
          { href: '/management/blog', label: 'Insights' },
          { href: '/management/contact', label: 'Contact' },
        ];
      default:
        return [
          { href: '/', label: 'Home' },
          { href: '/#about', label: 'About' },
          { href: '/#vision', label: 'Vision' },
          { href: '/#contact', label: 'Contact' },
        ];
    }
  };

  const getBrandName = () => {
    switch (variant) {
      case 'properties':
        return 'Canterra Properties';
      case 'management':
        return 'Canterra Management';
      default:
        return 'Canterra Group';
    }
  };

  const navLinks = getNavLinks();
  const brandName = getBrandName();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-light-clay">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href={variant === 'group' ? '/' : `/${variant}`} className="flex items-center gap-3">
            <FourCsIcon className="w-10 h-10 text-charcoal" />
            <span className="text-xl font-medium text-charcoal tracking-tight">{brandName}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-charcoal/70 hover:text-charcoal transition-colors duration-300 text-sm tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            {variant === 'group' && (
              <Link href="/#contact" className="btn-primary text-sm">
                Get in Touch
              </Link>
            )}
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="ml-2 px-3 py-1 rounded border border-orange text-orange hover:bg-orange hover:text-white transition-colors duration-300 text-sm font-medium"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-charcoal transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-charcoal transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-charcoal transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-light-clay">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-charcoal/70 hover:text-charcoal transition-colors duration-300 text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {/* Mobile Language Toggle */}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMenuOpen(false);
                }}
                className="mt-2 px-3 py-2 rounded border border-orange text-orange hover:bg-orange hover:text-white transition-colors duration-300 text-sm font-medium w-full"
              >
                {language === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
