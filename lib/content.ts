import editorial from './archive-editorial.json';
import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { november02BlogPosts } from './november02-blog';
import { november02ResearchPosts } from './november02-research';
import { november04BlogPosts } from './november04-blog';
import { november04ResearchPosts } from './november04-research';
import { november05BlogPosts } from './november05-blog';
import { november10BlogPosts } from './november10-blog';
import { november12BlogPosts } from './november12BlogPosts';
import { december19BlogPosts } from './december19BlogPosts';
import { december29BlogPosts } from './december29BlogPosts';
import { november19BlogPosts } from './november19BlogPosts';
import { november20BlogPosts } from './november20BlogPosts';
import { november21BlogPosts } from './november21BlogPosts';
import { november22BlogPosts } from './november22BlogPosts';
import { november23BlogPosts } from './november23BlogPosts';
import { november24BlogPosts } from './november24BlogPosts';
import { november18BlogPosts } from './november18BlogPosts';
import { november17BlogPosts } from './november17BlogPosts';
import { november16BlogPosts } from './november16BlogPosts';
import { november11BlogPosts } from './november11-blog';
import { november09BlogPosts } from './november09-blog';
import { november08BlogPosts } from './november08-blog';
import { november07BlogPosts } from './november07-blog';
import { november06BlogPosts } from './november06-blog';
import { november05ResearchPosts } from './november05-research';
import { november10ResearchPosts } from './november10-research';
import { november12ResearchPosts } from './november12ResearchPosts';
import { november19ResearchPosts } from './november19ResearchPosts';
import { november20ResearchPosts } from './november20ResearchPosts';
import { november21ResearchPosts } from './november21ResearchPosts';
import { november22ResearchPosts } from './november22ResearchPosts';
import { november23ResearchPosts } from './november23ResearchPosts';
import { november24ResearchPosts } from './november24ResearchPosts';
import { november18ResearchPosts } from './november18ResearchPosts';
import { november17ResearchPosts } from './november17ResearchPosts';
import { november16ResearchPosts } from './november16ResearchPosts';
import { november11ResearchPosts } from './november11-research';
import { november09ResearchPosts } from './november09-research';
import { november08ResearchPosts } from './november08-research';
import { november07ResearchPosts } from './november07-research';
import { november06ResearchPosts } from './november06-research';
import { november03BlogPosts } from './november03-blog';
import { november03ResearchPosts } from './november03-research';
import { november01BlogPosts } from './november01-blog';
import { november01ResearchPosts } from './november01-research';
import { october12BlogPosts } from './october12-blog';
import { october12ResearchPosts } from './october12-research';
import { october22BlogPosts } from './october22-blog';
import { october26BlogPosts } from './october26-blog';
import { october27BlogPosts } from './october27-blog';
import { october28BlogPosts } from './october28-blog';
import { october25BlogPosts } from './october25-blog';
import { october22ResearchPosts } from './october22-research';
import { october26ResearchPosts } from './october26-research';
import { october27ResearchPosts } from './october27-research';
import { october28ResearchPosts } from './october28-research';
import { october25ResearchPosts } from './october25-research';

const legacyBlogPosts: BlogPost[] = [
  
];
const legacyResearchPosts: ResearchPost[] = [
  
];

const allBlogPosts: BlogPost[] = [
  ...december29BlogPosts,
  ...december19BlogPosts,
  ...november12BlogPosts,
  ...november19BlogPosts,
  ...november20BlogPosts,
  ...november21BlogPosts,
  ...november24BlogPosts,
  ...november23BlogPosts,
  ...november22BlogPosts,
  ...november17BlogPosts,
  ...november16BlogPosts,
  ...november11BlogPosts,
  ...november10BlogPosts,
  ...november09BlogPosts,
  ...november08BlogPosts,
  ...november07BlogPosts,
  ...november06BlogPosts,
  ...november05BlogPosts,
  ...november04BlogPosts,
  ...november03BlogPosts,
  ...november02BlogPosts,
  ...november01BlogPosts,
  ...october28BlogPosts,
  ...october27BlogPosts,...october26BlogPosts, ...october25BlogPosts, ...october22BlogPosts, ...october12BlogPosts, ...legacyBlogPosts];
const allResearchPosts: ResearchPost[] = [
  ...november12ResearchPosts,
  ...november19ResearchPosts,
  ...november20ResearchPosts,
  ...november21ResearchPosts,
  ...november24ResearchPosts,
  ...november23ResearchPosts,
  ...november22ResearchPosts,
  ...november17ResearchPosts,
  ...november16ResearchPosts,
  ...november11ResearchPosts,
  ...november10ResearchPosts,
  ...november09ResearchPosts,
  ...november08ResearchPosts,
  ...november07ResearchPosts,
  ...november06ResearchPosts,
  ...november05ResearchPosts,
  ...november04ResearchPosts,
  ...november03ResearchPosts,
  ...november02ResearchPosts,
  ...november01ResearchPosts,
  ...october28ResearchPosts,
  ...october27ResearchPosts,...october26ResearchPosts, ...october25ResearchPosts, ...october22ResearchPosts, ...october12ResearchPosts, ...legacyResearchPosts];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/contact-us', label: 'Contact' }
];


const articleEdits: Record<string, { title?: string; description?: string; summary?: string }> = editorial.edits;
const hiddenEditions: Record<string, string> = { ...editorial.earlier, ...editorial.redirects };

function archiveIndex<T extends { slug: string; title: string }>(posts: T[], section: string) {
  const seen = new Set<string>();
  return posts.filter(post => {
    const path = '/' + section + '/' + post.slug;
    Object.assign(post, articleEdits[path]);
    if (seen.has(path) || hiddenEditions[path]) return false;
    seen.add(path);
    return true;
  });
}

export const blogPosts = archiveIndex(allBlogPosts, 'blog');
export const researchPosts = archiveIndex(allResearchPosts, 'research');

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return allBlogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return allResearchPosts.find((post) => post.slug === slug); }
