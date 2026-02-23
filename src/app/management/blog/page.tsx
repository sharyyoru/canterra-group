import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { getBlogPostsPublic, getFeaturedBlogPost, getBlogCategories, getBlogPageCMS } from '@/lib/cms';
import { BlogPostsGrid } from '@/components/management/BlogPostsGrid';

export const metadata = {
  title: 'Insights & Blog | Canterra Management',
  description: 'Industry insights, property management tips, and market analysis from the Canterra Management team.',
};

export default async function BlogPage() {
  const [posts, featuredPost, categories, cmsContent] = await Promise.all([
    getBlogPostsPublic(),
    getFeaturedBlogPost(),
    getBlogCategories(),
    getBlogPageCMS(),
  ]);

  // Use featured post or first post for hero
  const heroPost = featuredPost || posts[0];
  
  // Get non-featured posts for grid
  const gridPosts = featuredPost 
    ? posts.filter(p => p.id !== featuredPost.id) 
    : posts.slice(1);

  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">
                {cmsContent?.hero_badge || 'Insights'}
              </span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                {cmsContent?.hero_title || 'Industry Knowledge & Expertise'}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                {cmsContent?.hero_description || 'Stay informed with the latest insights, trends, and best practices in property management from our team of experts.'}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {heroPost && (
          <section className="py-16 bg-white border-b border-light-clay">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="aspect-[16/10] bg-light-clay overflow-hidden">
                  {heroPost.featured_image_url ? (
                    <img 
                      src={heroPost.featured_image_url} 
                      alt={heroPost.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 flex items-center justify-center">
                      <FourCsIcon className="w-24 h-24 text-charcoal/10" />
                    </div>
                  )}
                </div>
                
                <div>
                  <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Featured</span>
                  <h2 className="text-charcoal text-3xl mb-4">{heroPost.title}</h2>
                  <p className="text-charcoal/60 mb-6 leading-relaxed">
                    {heroPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-charcoal/50 text-sm mb-8">
                    <span>{new Date(heroPost.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span>•</span>
                    <span>{heroPost.read_time}</span>
                  </div>
                  <Link href={`/management/blog/${heroPost.slug}`} className="btn-secondary">
                    Read Article
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        <BlogPostsGrid posts={gridPosts} categories={categories} />

        {/* Newsletter */}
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
