import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';

export default function NotFound() {
  return (
    <>
      <Navigation variant="group" />
      
      <main className="pt-20 min-h-screen flex items-center justify-center bg-light-clay/20">
        <div className="container-custom text-center py-20">
          <FourCsIcon className="w-20 h-20 text-charcoal/20 mx-auto mb-8" />
          
          <h1 className="text-6xl md:text-8xl text-charcoal/20 font-light mb-4">404</h1>
          
          <h2 className="text-2xl md:text-3xl text-charcoal mb-4">Page Not Found</h2>
          
          <p className="text-charcoal/60 max-w-md mx-auto mb-10">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let us help you find your way.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              Return Home
            </Link>
            <Link href="/properties" className="btn-secondary">
              Browse Properties
            </Link>
          </div>
        </div>
      </main>

      <Footer variant="group" />
    </>
  );
}
