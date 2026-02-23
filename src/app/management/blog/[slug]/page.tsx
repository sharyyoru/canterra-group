import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { getBlogPostBySlug, getBlogPostsPublic } from '@/lib/cms';
import type { Metadata } from 'next';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Canterra Management`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  // Get related posts (same category, excluding current post, max 3)
  const allPosts = await getBlogPostsPublic();
  const relatedPosts = allPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Article Header */}
        <article className="py-16 md:py-24 bg-white">
          <div className="container-custom max-w-4xl">
            <Link 
              href="/management/blog" 
              className="text-orange text-sm font-medium tracking-wider uppercase mb-6 block hover:text-orange/80 inline-flex items-center gap-2"
            >
              ← Back to Blog
            </Link>

            <div className="mb-8">
              <span className="text-orange text-xs tracking-wider uppercase mb-4 block">{post.category}</span>
              <h1 className="text-charcoal text-4xl md:text-5xl mb-6">{post.title}</h1>
              
              <div className="flex items-center gap-6 text-charcoal/60 text-sm">
                <span>{post.author}</span>
                <span>•</span>
                <span>{new Date(post.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span>•</span>
                <span>{post.read_time}</span>
              </div>
            </div>

            {/* Featured Image */}
            {post.featured_image_url && (
              <div className="aspect-[21/9] bg-light-clay mb-12 overflow-hidden">
                <img 
                  src={post.featured_image_url} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Excerpt */}
            <div className="text-charcoal/80 text-xl leading-relaxed mb-12 pb-8 border-b border-light-clay">
              {post.excerpt}
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-charcoal/80 leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br /><br />') }}
              />
            </div>

            {/* Article Footer */}
            <div className="mt-12 pt-8 border-t border-light-clay">
              <div className="flex items-center gap-4">
                <span className="text-charcoal/60 text-sm">Category:</span>
                <Link 
                  href="/management/blog" 
                  className="px-4 py-2 bg-light-clay/50 text-charcoal text-sm hover:bg-light-clay transition-colors duration-300"
                >
                  {post.category}
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="section-padding bg-light-clay/30">
            <div className="container-custom">
              <h2 className="text-charcoal text-3xl mb-12">Related Articles</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <article key={relatedPost.id} className="group bg-white">
                    <Link href={`/management/blog/${relatedPost.slug}`}>
                      <div className="aspect-[16/10] bg-light-clay mb-6 overflow-hidden">
                        {relatedPost.featured_image_url ? (
                          <img 
                            src={relatedPost.featured_image_url} 
                            alt={relatedPost.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-charcoal/10 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                            <FourCsIcon className="w-12 h-12 text-charcoal/10" />
                          </div>
                        )}
                      </div>
                      
                      <div className="p-6">
                        <span className="text-orange text-xs tracking-wider uppercase">{relatedPost.category}</span>
                        
                        <h3 className="text-charcoal text-xl mt-2 mb-3 group-hover:text-orange transition-colors duration-300">
                          {relatedPost.title}
                        </h3>
                        
                        <p className="text-charcoal/60 text-sm leading-relaxed mb-4">
                          {relatedPost.excerpt}
                        </p>
                        
                        <div className="flex items-center gap-4 text-charcoal/40 text-sm">
                          <span>{new Date(relatedPost.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          <span>•</span>
                          <span>{relatedPost.read_time}</span>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter CTA */}
        <section className="section-padding bg-charcoal">
          <div className="container-custom text-center">
            <h2 className="text-white mb-4">Stay Informed</h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              Subscribe to our newsletter for the latest industry insights and property management tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-orange outline-none transition-colors duration-300"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer variant="management" />
    </>
  );
}
