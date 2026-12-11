import React from 'react';
import { BlogPost } from '../data/blogPosts';
import { formatLocalizedPath } from '../utils/url';
import { AppLink } from '../components/common/AppLink';
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, Sparkles } from 'lucide-react';

interface BlogPostPageProps {
  post: BlogPost;
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, currentLang, onNavigate }) => {
  const renderWithToolLinks = (text: string) => {
    const parts = text.split(/(Merge PDF tool|Split PDF tool)/g);
    return parts.map((part, idx) => {
      if (part === 'Merge PDF tool') {
        return (
          <AppLink
            key={idx}
            to={formatLocalizedPath('/merge-pdf', currentLang)}
            onNavigate={onNavigate}
            className="text-brand-600 font-semibold underline hover:text-brand-700"
          >
            Merge PDF tool
          </AppLink>
        );
      }
      if (part === 'Split PDF tool') {
        return (
          <AppLink
            key={idx}
            to={formatLocalizedPath('/split-pdf', currentLang)}
            onNavigate={onNavigate}
            className="text-brand-600 font-semibold underline hover:text-brand-700"
          >
            Split PDF tool
          </AppLink>
        );
      }
      return part;
    });
  };

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <AppLink
          to="/blog"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Guides</span>
        </AppLink>

        <article className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
              <span>•</span>
              <span>Updated {post.publishedAt}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {post.title}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed">{post.excerpt}</p>

            <figure className="pt-3">
              <img
                src={
                  post.targetToolPath === '/merge-pdf'
                    ? '/images/merge-pdf-tool.webp'
                    : '/images/split-pdf-tool.webp'
                }
                alt={
                  post.targetToolPath === '/merge-pdf'
                    ? 'Online PDF merger tool interface on SimplePDF'
                    : 'Online PDF splitter interface on SimplePDF'
                }
                width={1200}
                height={760}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-slate-200 shadow-2xs"
              />
            </figure>
          </header>

          <div className="space-y-8">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets &&
                  (section.ordered ? (
                    <ol className="space-y-2 pt-1 list-decimal pl-5 text-sm sm:text-base text-slate-600">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          {renderWithToolLinks(bullet)}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                          <span>{renderWithToolLinks(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
              </section>
            ))}
          </div>

          {/* CTA Card */}
          <div className="bg-brand-50/70 border border-brand-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Try It Free in Your Browser</span>
              </div>
              <p className="text-sm font-semibold text-slate-800">
                100% private — zero server uploads, no watermarks.
              </p>
            </div>

            <AppLink
              to={formatLocalizedPath(post.targetToolPath, currentLang)}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-sm transition-colors shrink-0"
            >
              <span>{post.targetToolName}</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
        </article>
      </div>
    </div>
  );
};
