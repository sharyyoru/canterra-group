import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';

export const metadata = {
  title: 'Insights & Blog | Canterra Management',
  description: 'Industry insights, property management tips, and market analysis from the Canterra Management team.',
};

const posts = [
  {
    id: 1,
    title: 'The Future of Commercial Property Management',
    excerpt: 'Exploring emerging trends in technology, sustainability, and tenant experience that are reshaping commercial real estate.',
    category: 'Industry Trends',
    date: 'January 15, 2026',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Maximizing Property Value Through Strategic Maintenance',
    excerpt: 'How proactive maintenance programs can significantly increase property value and reduce long-term costs.',
    category: 'Best Practices',
    date: 'January 8, 2026',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'Creating Exceptional Tenant Experiences',
    excerpt: 'The key elements of tenant satisfaction and how property managers can exceed expectations.',
    category: 'Tenant Relations',
    date: 'December 28, 2025',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Sustainable Building Practices: A Complete Guide',
    excerpt: 'Implementing eco-friendly initiatives that benefit the environment, tenants, and your bottom line.',
    category: 'Sustainability',
    date: 'December 20, 2025',
    readTime: '7 min read',
  },
  {
    id: 5,
    title: '2026 Real Estate Market Outlook',
    excerpt: 'Our analysis of market trends and predictions for the coming year in residential and commercial sectors.',
    category: 'Market Analysis',
    date: 'December 12, 2025',
    readTime: '8 min read',
  },
  {
    id: 6,
    title: 'The Art of Lease Negotiations',
    excerpt: 'Strategies for creating win-win lease agreements that benefit both property owners and tenants.',
    category: 'Best Practices',
    date: 'December 5, 2025',
    readTime: '5 min read',
  },
];

export default function BlogPage() {
  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Insights</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                Industry Knowledge & Expertise
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Stay informed with the latest insights, trends, and best practices in property management from our team of experts.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-16 bg-white border-b border-light-clay">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="aspect-[16/10] bg-light-clay overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 flex items-center justify-center">
                  <FourCsIcon className="w-24 h-24 text-charcoal/10" />
                </div>
              </div>
              
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Featured</span>
                <h2 className="text-charcoal text-3xl mb-4">The Future of Commercial Property Management</h2>
                <p className="text-charcoal/60 mb-6 leading-relaxed">
                  Exploring emerging trends in technology, sustainability, and tenant experience that are reshaping commercial real estate management for the next decade.
                </p>
                <div className="flex items-center gap-4 text-charcoal/50 text-sm mb-8">
                  <span>January 15, 2026</span>
                  <span>•</span>
                  <span>5 min read</span>
                </div>
                <Link href="/management/blog/1" className="btn-secondary">
                  Read Article
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-light-clay/30">
          <div className="container-custom">
            <div className="flex flex-wrap gap-4">
              {['All', 'Industry Trends', 'Best Practices', 'Market Analysis', 'Sustainability', 'Tenant Relations'].map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
                    category === 'All'
                      ? 'bg-charcoal text-white'
                      : 'bg-white text-charcoal/60 hover:text-charcoal'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article key={post.id} className="group">
                  <Link href={`/management/blog/${post.id}`}>
                    <div className="aspect-[16/10] bg-light-clay mb-6 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-charcoal/10 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                        <FourCsIcon className="w-12 h-12 text-charcoal/10" />
                      </div>
                    </div>
                    
                    <span className="text-orange text-xs tracking-wider uppercase">{post.category}</span>
                    
                    <h3 className="text-charcoal text-xl mt-2 mb-3 group-hover:text-orange transition-colors duration-300">
                      {post.title}
                    </h3>
                    
                    <p className="text-charcoal/60 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-charcoal/40 text-sm">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button className="btn-secondary">
                Load More Articles
              </button>
            </div>
          </div>
        </section>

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
