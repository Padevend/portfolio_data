import { useMemo, useState } from 'react';
import { Icon } from './Icon';
import { SearchIcon, ArrowUpRightIcon, CloseIcon } from '../icons';

export interface PostCardData {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: string;
  categoryLabel: string;
  tags: string[];
  formattedDate: string;
  readingTime: number;
  featured: boolean;
  coverImage?: string;
}

export interface BlogFilterProps {
  posts: PostCardData[];
  categories: Array<{ value: string; label: string }>;
  labels: {
    allCategories: string;
    searchPlaceholder: string;
    featuredLabel: string;
    readingTimeSuffix: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    noArticlesYet: string;
  };
}

export function BlogFilter({ posts, categories, labels }: BlogFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [query, setQuery] = useState<string>('');

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== 'ALL' && post.category !== selectedCategory) {
        return false;
      }
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, selectedTag, query]);

  const featuredPost = useMemo(() => {
    if (selectedCategory !== 'ALL' || selectedTag || query.trim()) return null;
    return filtered.find((p) => p.featured) ?? null;
  }, [filtered, selectedCategory, selectedTag, query]);

  const remainingPosts = useMemo(() => {
    if (!featuredPost) return filtered;
    return filtered.filter((p) => p.slug !== featuredPost.slug);
  }, [filtered, featuredPost]);

  const reset = () => {
    setSelectedCategory('ALL');
    setSelectedTag('');
    setQuery('');
  };

  if (posts.length === 0) {
    return (
      <div className="surface-card rounded-sm p-10 max-w-2xl">
        <p className="text-sm text-[var(--text-secondary)]">
          {labels.noArticlesYet}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="space-y-4 pb-6 border-b border-[var(--border)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div role="tablist" aria-label="Blog categories" className="flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'ALL'}
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-sm font-mono-tech text-xs border transition-colors cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-medium'
                  : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {labels.allCategories}
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-3 py-1.5 rounded-sm font-mono-tech text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-medium'
                      : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
              <Icon icon={SearchIcon} size={16} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchPlaceholder}
              className="w-full h-10 pl-9 pr-8 rounded-sm border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={labels.resetFilters}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Icon icon={CloseIcon} size={14} />
              </button>
            )}
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {allTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? '' : tag)}
                  className={`px-2.5 py-0.5 rounded-sm font-mono-tech text-[11px] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent-text)] bg-[var(--accent-subtle)] text-[var(--accent-text)]'
                      : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Featured Article */}
      {featuredPost && (
        <article className="surface-card surface-interactive rounded-sm p-6 sm:p-10 group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
                <span className="text-[var(--accent-text)] uppercase tracking-wider">
                  {labels.featuredLabel}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-secondary)]">
                  {featuredPost.categoryLabel}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-muted)]">
                  {featuredPost.formattedDate}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-muted)]">
                  {featuredPost.readingTime} {labels.readingTimeSuffix}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                <a href={featuredPost.href}>{featuredPost.title}</a>
              </h2>

              <p className="type-body text-[var(--text-secondary)] max-w-2xl">
                {featuredPost.excerpt}
              </p>

              {featuredPost.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {featuredPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-[var(--border)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a href={featuredPost.href} className="btn-secondary">
                <span>Read</span>
                <Icon icon={ArrowUpRightIcon} size={16} />
              </a>
            </div>
          </div>
        </article>
      )}

      {/* Articles List */}
      {filtered.length > 0 ? (
        remainingPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {remainingPosts.map((post) => (
              <article
                key={post.slug}
                className="surface-card surface-interactive rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6 group"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-text)]">{post.categoryLabel}</span>
                    <span>·</span>
                    <span>{post.formattedDate}</span>
                    <span>·</span>
                    <span>
                      {post.readingTime} {labels.readingTimeSuffix}
                    </span>
                  </div>

                  <h2 className="type-card text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    <a href={post.href}>{post.title}</a>
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[11px] text-[var(--text-muted)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={post.href}
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-text)] shrink-0"
                  >
                    <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )
      ) : (
        <div className="surface-card rounded-sm p-10 text-center space-y-4 max-w-xl mx-auto">
          <p className="font-display text-xl text-[var(--text-primary)]">
            {labels.emptyTitle}
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            {labels.emptyDescription}
          </p>
          <button
            type="button"
            onClick={reset}
            className="btn-secondary cursor-pointer"
          >
            {labels.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
}
