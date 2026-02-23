'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getBlogPostsAdmin, createBlogPost, updateBlogPost, deleteBlogPost } from '@/lib/cms';
import type { BlogPost } from '@/lib/cms';

export default function BlogManagementPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const hasAdminAccess = async (userId: string) => {
    const { data: userRow, error: userError } = await supabase
      .from('users')
      .select('id, is_active')
      .eq('id', userId)
      .maybeSingle();

    if (userError || !userRow?.is_active) {
      return false;
    }

    const { data: roleRows, error: roleError } = await supabase
      .from('user_roles')
      .select('id, roles!inner(name)')
      .eq('user_id', userId)
      .eq('roles.name', 'admin');

    if (roleError) {
      return false;
    }

    return Array.isArray(roleRows) && roleRows.length > 0;
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  useEffect(() => {
    const loadAdmin = async () => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session.session?.user?.id;
      const userEmail = session.session?.user?.email;

      if (!userId || !userEmail) {
        router.replace('/admin/login');
        return;
      }

      const isAdmin = await hasAdminAccess(userId);
      if (!isAdmin) {
        await supabase.auth.signOut();
        router.replace('/admin/login');
        return;
      }

      setEmail(userEmail);
      loadPosts();
    };

    loadAdmin();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    const data = await getBlogPostsAdmin();
    setPosts(data);
    setLoading(false);
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setIsEditing(true);
    setMessage(null);
  };

  const handleNew = () => {
    setEditingPost({
      slug: '',
      title: '',
      excerpt: '',
      content: '',
      category: 'Industry Trends',
      author: 'Canterra Management',
      published_date: new Date().toISOString().split('T')[0],
      read_time: '5 min read',
      featured: false,
      display_order: 0,
      status: 'draft',
    });
    setIsEditing(true);
    setMessage(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingPost(null);
    setMessage(null);
  };

  const handleSave = async () => {
    if (!editingPost || !editingPost.slug || !editingPost.title) {
      setMessage({ type: 'error', text: 'Please fill in required fields (slug, title)' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      if (editingPost.id) {
        // Update existing post
        const updated = await updateBlogPost(editingPost.id, editingPost);
        if (updated) {
          setMessage({ type: 'success', text: 'Blog post updated successfully!' });
          await loadPosts();
          setIsEditing(false);
          setEditingPost(null);
        } else {
          setMessage({ type: 'error', text: 'Failed to update blog post' });
        }
      } else {
        // Create new post
        const created = await createBlogPost(editingPost);
        if (created) {
          setMessage({ type: 'success', text: 'Blog post created successfully!' });
          await loadPosts();
          setIsEditing(false);
          setEditingPost(null);
        } else {
          setMessage({ type: 'error', text: 'Failed to create blog post' });
        }
      }
    } catch (error) {
      console.error('Error saving blog post:', error);
      setMessage({ type: 'error', text: 'An error occurred while saving' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) {
      return;
    }

    const success = await deleteBlogPost(id);
    if (success) {
      setMessage({ type: 'success', text: 'Blog post deleted successfully!' });
      await loadPosts();
    } else {
      setMessage({ type: 'error', text: 'Failed to delete blog post' });
    }
  };

  // Generate URL-friendly slug from title
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  };

  const handleChange = (field: keyof BlogPost, value: any) => {
    if (!editingPost) return;
    
    // Auto-generate slug from title for new posts only
    if (field === 'title' && !editingPost.id && value) {
      const autoSlug = generateSlug(value);
      setEditingPost({ ...editingPost, title: value, slug: autoSlug });
    } else {
      setEditingPost({ ...editingPost, [field]: value });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <div className="text-charcoal">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-light-clay/30 flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white shadow-md min-h-screen p-8 sticky top-0 overflow-y-auto">
        <div className="mb-8">
          <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block hover:text-orange/80">
            ← Dashboard
          </Link>
          <h2 className="text-charcoal text-xl font-medium mb-1">Blog Management</h2>
          <p className="text-charcoal/60 text-sm">{email}</p>
        </div>

        <button type="button" className="btn-secondary w-full mb-8" onClick={handleSignOut}>
          Sign out
        </button>

        <nav className="space-y-2 border-b border-light-clay pb-8">
          <Link href="/admin/projects" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Projects
          </Link>
          <Link href="/admin/services" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Services
          </Link>
          <Link href="/admin/properties" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Properties
          </Link>
          <Link href="/admin/amenities" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Amenities
          </Link>
          <Link href="/admin/team" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Team
          </Link>
          <Link href="/admin/leads" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Leads
          </Link>
          <Link href="/admin/blog" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
            Blog Posts
          </Link>
        </nav>

        <nav className="space-y-2 mt-8">
          <div className="px-4 py-2 text-charcoal/60 text-xs font-medium tracking-wider uppercase">CMS</div>
          <Link href="/admin/cms/landing-page" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Landing Page
          </Link>
          <Link href="/admin/cms/about" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            About Page
          </Link>
          <Link href="/admin/cms/management" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Management Home
          </Link>
          <Link href="/admin/cms/services" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Services Page
          </Link>
          <Link href="/admin/cms/projects" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Projects Page
          </Link>
          <Link href="/admin/cms/blog" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Blog Page
          </Link>
          <Link href="/admin/cms/properties-contact" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Properties Contact
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-8 md:p-12">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-charcoal text-4xl font-bold mb-2">Blog Management</h1>
              <p className="text-charcoal/60">Manage blog posts and articles</p>
            </div>
            {!isEditing && (
              <button onClick={handleNew} className="btn-primary">
                + New Post
              </button>
            )}
          </div>

          {/* Message */}
          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Edit Form */}
          {isEditing && editingPost && (
            <div className="bg-white border border-light-clay rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-charcoal mb-6">
                {editingPost.id ? 'Edit Post' : 'New Post'}
              </h2>

              <div className="space-y-6">
                {/* Slug & Status Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Slug (URL) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editingPost.slug || ''}
                      onChange={(e) => handleChange('slug', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                      placeholder="url-friendly-slug"
                    />
                    <p className="text-xs text-charcoal/60 mt-1">
                      {!editingPost.id ? 'Auto-generated from title. You can edit it manually.' : 'URL-friendly identifier for this post'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Status</label>
                    <select
                      value={editingPost.status || 'draft'}
                      onChange={(e) => handleChange('status', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                {/* Title */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Title (English) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editingPost.title || ''}
                      onChange={(e) => handleChange('title', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                      placeholder="Post Title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Title (Arabic)</label>
                    <input
                      type="text"
                      value={editingPost.title_ar || ''}
                      onChange={(e) => handleChange('title_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent text-right"
                      placeholder="عنوان المقال"
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Excerpt */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Excerpt (English)</label>
                    <textarea
                      value={editingPost.excerpt || ''}
                      onChange={(e) => handleChange('excerpt', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent resize-none"
                      placeholder="Brief summary..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Excerpt (Arabic)</label>
                    <textarea
                      value={editingPost.excerpt_ar || ''}
                      onChange={(e) => handleChange('excerpt_ar', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent resize-none text-right"
                      placeholder="ملخص موجز..."
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Content (English)</label>
                    <textarea
                      value={editingPost.content || ''}
                      onChange={(e) => handleChange('content', e.target.value)}
                      rows={8}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent resize-none"
                      placeholder="Full article content..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Content (Arabic)</label>
                    <textarea
                      value={editingPost.content_ar || ''}
                      onChange={(e) => handleChange('content_ar', e.target.value)}
                      rows={8}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent resize-none text-right"
                      placeholder="محتوى المقال الكامل..."
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Category & Author */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Category (English)</label>
                    <input
                      type="text"
                      value={editingPost.category || ''}
                      onChange={(e) => handleChange('category', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                      placeholder="Industry Trends"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Category (Arabic)</label>
                    <input
                      type="text"
                      value={editingPost.category_ar || ''}
                      onChange={(e) => handleChange('category_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent text-right"
                      placeholder="اتجاهات الصناعة"
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Author */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Author (English)</label>
                    <input
                      type="text"
                      value={editingPost.author || ''}
                      onChange={(e) => handleChange('author', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                      placeholder="Canterra Management"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Author (Arabic)</label>
                    <input
                      type="text"
                      value={editingPost.author_ar || ''}
                      onChange={(e) => handleChange('author_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent text-right"
                      placeholder="إدارة كانتيرا"
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Date & Read Time */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Published Date</label>
                    <input
                      type="date"
                      value={editingPost.published_date || ''}
                      onChange={(e) => handleChange('published_date', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Read Time (EN)</label>
                    <input
                      type="text"
                      value={editingPost.read_time || ''}
                      onChange={(e) => handleChange('read_time', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                      placeholder="5 min read"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Read Time (AR)</label>
                    <input
                      type="text"
                      value={editingPost.read_time_ar || ''}
                      onChange={(e) => handleChange('read_time_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent text-right"
                      placeholder="5 دقائق قراءة"
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Featured Image & Display Order */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Featured Image URL</label>
                    <input
                      type="text"
                      value={editingPost.featured_image_url || ''}
                      onChange={(e) => handleChange('featured_image_url', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Display Order</label>
                    <input
                      type="number"
                      value={editingPost.display_order || 0}
                      onChange={(e) => handleChange('display_order', parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Featured Checkbox */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={editingPost.featured || false}
                    onChange={(e) => handleChange('featured', e.target.checked)}
                    className="w-4 h-4 text-orange focus:ring-orange border-light-clay rounded"
                  />
                  <label htmlFor="featured" className="ml-2 text-sm text-charcoal">
                    Featured Post (shown at top of blog page)
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <button onClick={handleSave} disabled={saving} className="btn-primary">
                    {saving ? 'Saving...' : editingPost.id ? 'Update Post' : 'Create Post'}
                  </button>
                  <button onClick={handleCancel} className="btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Posts List */}
          {!isEditing && (
            <div className="bg-white border border-light-clay rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-light-clay/30">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Featured
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-charcoal uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-clay">
                    {posts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-charcoal/60">
                          No blog posts yet. Click "New Post" to create one.
                        </td>
                      </tr>
                    ) : (
                      posts.map((post) => (
                        <tr key={post.id} className="hover:bg-light-clay/10">
                          <td className="px-6 py-4">
                            <div className="text-sm font-medium text-charcoal">{post.title}</div>
                            <div className="text-xs text-charcoal/60">{post.slug}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-charcoal">{post.category}</td>
                          <td className="px-6 py-4 text-sm text-charcoal">{post.published_date}</td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 text-xs rounded ${
                                post.status === 'published'
                                  ? 'bg-green-100 text-green-800'
                                  : post.status === 'draft'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {post.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-charcoal">
                            {post.featured ? '⭐ Yes' : 'No'}
                          </td>
                          <td className="px-6 py-4 text-right text-sm space-x-2">
                            <button
                              onClick={() => handleEdit(post)}
                              className="text-orange hover:text-orange/80"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(post.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
