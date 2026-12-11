import React from 'react';
import { BLOG_POSTS } from '../data/blogPosts';
import { formatLocalizedPath } from '../utils/url';
import { AppLink } from '../components/common/AppLink';
import { BookOpen, Clock, ArrowRight, ArrowLeft } from 'lucide-react';

interface BlogPageProps {
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ currentLang, onNavigate }) => {
  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <AppLink
          to={formatLocalizedPath('/', currentLang)}
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </AppLink>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>PDF Guides &amp; Tutorials</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            SimplePDF Guides &amp; How-To Articles
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Step-by-step tutorials to help you merge PDFs, extract pages, and manage documents privately in your browser.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-brand-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                  <span>•</span>
                  <span>{post.publishedAt}</span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                  <AppLink
                    to={`/blog/${post.slug}`}
                    onNavigate={onNavigate}
                    className="text-left hover:text-brand-600 transition-colors"
                  >
                    {post.title}
                  </AppLink>
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <AppLink
                  to={`/blog/${post.slug}`}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>

                <AppLink
                  to={formatLocalizedPath(post.targetToolPath, currentLang)}
                  onNavigate={onNavigate}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900"
                >
                  {post.targetToolName}
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
