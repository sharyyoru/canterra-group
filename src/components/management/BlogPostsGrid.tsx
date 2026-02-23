'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import type { BlogPost } from '@/lib/cms';

interface BlogPostsGridProps {
  posts: BlogPost[];
  categories: string[];
}

const POSTS_PER_PAGE = 6;

export function BlogPostsGrid({ posts, categories }: BlogPostsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);

  // Filter posts based on selected category
  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  // Get posts to display (with pagination)
  const displayedPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  // Reset visible count when category changes
  useEffect(() => {
    setVisibleCount(POSTS_PER_PAGE);
  }, [selectedCategory]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + POSTS_PER_PAGE);
  };

  return (
    <>
      {/* Categories */}
      <section className="py-8 bg-light-clay/30">
        <div className="container-custom">
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
                selectedCategory === 'All'
                  ? 'bg-charcoal text-white'
                  : 'bg-white text-charcoal/60 hover:text-charcoal'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
                  selectedCategory === category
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
          {filteredPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedPosts.map((post) => (
                  <article key={post.id} className="group">
                    <Link href={`/management/blog/${post.slug}`}>
                      <div className="aspect-[16/10] bg-light-clay mb-6 overflow-hidden">
                        {post.featured_image_url ? (
                          <img 
                            src={post.featured_image_url} 
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-charcoal/10 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                            <FourCsIcon className="w-12 h-12 text-charcoal/10" />
                          </div>
                        )}
                      </div>
                      
                      <span className="text-orange text-xs tracking-wider uppercase">{post.category}</span>
                      
                      <h3 className="text-charcoal text-xl mt-2 mb-3 group-hover:text-orange transition-colors duration-300">
                        {post.title}
                      </h3>
                      
                      <p className="text-charcoal/60 text-sm leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center gap-4 text-charcoal/40 text-sm">
                        <span>{new Date(post.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        <span>•</span>
                        <span>{post.read_time}</span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
              
              {hasMore && (
                <div className="text-center mt-12">
                  <button onClick={handleLoadMore} className="btn-secondary">
                    Load More Articles
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-charcoal/60">
                {selectedCategory === 'All' 
                  ? 'No blog posts available yet.' 
                  : `No posts found in "${selectedCategory}" category.`}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
