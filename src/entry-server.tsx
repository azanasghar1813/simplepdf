import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { TOOLS } from './data/tools';
import { BLOG_POSTS } from './data/blogPosts';
import { parsePath } from './utils/url';
import { resolveSEO } from './seo/metadata';

export function render(url: string) {
  const { cleanPath } = parsePath(url);
  const currentTool = TOOLS.find((t) => t.path === cleanPath);
  const isBlogPost = cleanPath.startsWith('/blog/') && cleanPath.length > 6;
  const blogSlug = isBlogPost ? cleanPath.replace('/blog/', '') : null;
  const currentBlogPost = blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) : undefined;

  const seo = resolveSEO(url, currentTool, currentBlogPost);
  const html = renderToString(<App initialPath={url} />);

  return { html, seo };
}
