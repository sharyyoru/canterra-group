import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';

export default function NotFound() {
  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        <section className="section-padding bg-white min-h-[60vh] flex items-center">
          <div className="container-custom text-center">
            <h1 className="text-charcoal text-5xl md:text-6xl mb-6">404</h1>
            <h2 className="text-charcoal text-2xl md:text-3xl mb-4">Article Not Found</h2>
            <p className="text-charcoal/60 text-lg mb-8 max-w-xl mx-auto">
              The article you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/management/blog" className="btn-primary">
              Back to Blog
            </Link>
          </div>
        </section>
      </main>

      <Footer variant="management" />
    </>
  );
}
