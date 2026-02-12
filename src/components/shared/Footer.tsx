import Link from 'next/link';
import { FourCsIcon } from '../icons/FourCsIcon';

interface FooterProps {
  variant?: 'group' | 'properties' | 'management';
}

export function Footer({ variant = 'group' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <FourCsIcon className="w-12 h-12 text-white" />
              <span className="text-xl font-medium tracking-tight">Canterra Group</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Quality, meticulous attention to detail, and a commitment to excellence in every endeavor.
            </p>
          </div>

          {/* Canterra Properties */}
          <div>
            <h4 className="text-sm font-medium tracking-wide mb-6 text-orange">Canterra Properties</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/properties" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/properties/search" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Search Properties
                </Link>
              </li>
              <li>
                <Link href="/properties/residential" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Residential
                </Link>
              </li>
              <li>
                <Link href="/properties/commercial" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Commercial
                </Link>
              </li>
            </ul>
          </div>

          {/* Canterra Management */}
          <div>
            <h4 className="text-sm font-medium tracking-wide mb-6 text-orange">Canterra Management</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/management" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/management/about" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/management/services" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/management/projects" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                  Our Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium tracking-wide mb-6 text-orange">Contact</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>info@canterragroup.com</li>
              <li>+1 (555) 123-4567</li>
              <li>
                123 Architecture Avenue<br />
                Suite 400<br />
                New York, NY 10001
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {currentYear} Canterra Group. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-white/40 hover:text-white text-sm transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/40 hover:text-white text-sm transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
