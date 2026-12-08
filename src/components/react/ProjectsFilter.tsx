import { useMemo, useState, type PointerEvent } from 'react';
import { Icon } from './Icon';
import { SearchIcon, ArrowUpRightIcon, CloseIcon } from '../icons';

export interface ProjectCardData {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  status: string;
  statusLabel: string;
  featured: boolean;
  technologies: string[];
  thumbnail?: string;
}

export interface ProjectsFilterProps {
  projects: ProjectCardData[];
  categories: Array<{ value: string; label: string }>;
  labels: {
    allCategories: string;
    searchPlaceholder: string;
    featured: string;
    viewProject: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
  };
}

function getStatusDotClass(status: string): string {
  const normalized = status.toLowerCase();
  if (
    normalized.includes('prod') ||
    normalized.includes('live') ||
    normalized.includes('active') ||
    normalized.includes('complet') ||
    normalized.includes('deployed') ||
    normalized.includes('termin')
  ) {
    return 'bg-[var(--status-success)]';
  }
  if (
    normalized.includes('progress') ||
    normalized.includes('wip') ||
    normalized.includes('dev') ||
    normalized.includes('cours') ||
    normalized.includes('build')
  ) {
    return 'bg-[var(--status-warning)]';
  }
  return 'bg-[var(--accent-text)]/80';
}

export function ProjectsFilter({
  projects,
  categories,
  labels,
}: ProjectsFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat =
        selectedCategory === 'ALL' || project.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.categoryLabel.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, selectedCategory, query]);

  const reset = () => {
    setSelectedCategory('ALL');
    setQuery('');
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const count = filtered.length;
  const totalFormatted = String(count).padStart(2, '0');

  const gridColsClass =
    count === 1
      ? 'grid-cols-1'
      : count === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="space-y-12 md:space-y-14">
      {/* Barre de filtrage minimale sans bordure lourde */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/[0.06]">
        <div
          role="tablist"
          aria-label={labels.allCategories}
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'ALL'}
            onClick={() => setSelectedCategory('ALL')}
            className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] tracking-wide transition-all duration-200 cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-medium'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]'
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
                className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] tracking-wide transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
          <div className="relative w-full sm:w-72">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]/75">
              <Icon icon={SearchIcon} size={14} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchPlaceholder}
              className="w-full h-9 pl-9 pr-8 rounded-full border border-white/[0.08] bg-white/[0.02] font-sans-body text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-white/[0.2] focus:bg-white/[0.035] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={labels.resetFilters}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <Icon icon={CloseIcon} size={13} />
              </button>
            )}
          </div>

          {count > 0 && (
            <span className="hidden sm:inline-block shrink-0 font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)]/65">
              {totalFormatted}
            </span>
          )}
        </div>
      </div>

      {/* Matrice modulaire sans gouttières à filets 1px */}
      {count > 0 ? (
        <div
          className={`grid ${gridColsClass} gap-[1px] bg-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden`}
        >
          {filtered.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const statusDotClass = getStatusDotClass(project.status);
            const isLast = idx === count - 1;

            const spanClass =
              isLast && count >= 3
                ? `${count % 2 === 1 ? 'md:col-span-2' : 'md:col-span-1'} ${
                    count % 3 === 1
                      ? 'lg:col-span-3'
                      : count % 3 === 2
                        ? 'lg:col-span-2'
                        : 'lg:col-span-1'
                  }`
                : '';

            return (
              <article
                key={project.slug}
                onPointerMove={handlePointerMove}
                className={`group relative flex flex-col justify-between bg-[var(--bg-primary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.022] ${spanClass}`}
              >
                {/* Reflet radial discret au survol */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 35%), rgba(126, 196, 227, 0.055), transparent 72%)',
                  }}
                />

                <div>
                  {/* Aperçu visuel monochrome ou grille architecturale */}
                  {project.thumbnail ? (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-white/[0.015]">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="h-full w-full object-cover grayscale-[35%] contrast-110 opacity-90 transition-[filter,opacity] duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full border-b border-white/[0.06] bg-white/[0.012] research-grid-bg p-6 sm:p-7 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent-text)]">
                          {indexLabel}
                        </span>
                        {project.featured && (
                          <span className="font-mono-tech text-[10.5px] tracking-wide text-[var(--text-secondary)]/80">
                            ★ {labels.featured}
                          </span>
                        )}
                      </div>

                      <p className="font-mono-tech text-[11px] tracking-wide text-[var(--text-muted)] truncate">
                        {project.categoryLabel}
                      </p>
                    </div>
                  )}

                  {/* Corps éditorial */}
                  <div className="relative p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[var(--accent-text)]/90">
                        {project.categoryLabel}
                      </span>

                      <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full shrink-0 ${statusDotClass}`}
                          aria-hidden="true"
                        />
                        <span>{project.statusLabel}</span>
                      </span>
                    </div>

                    <h2 className="font-display text-[20px] sm:text-[22px] font-medium leading-[1.24] tracking-[-0.025em] text-[var(--text-primary)] group-hover:text-white transition-colors">
                      <a
                        href={project.href}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {project.title}
                      </a>
                    </h2>

                    <p className="font-sans-body text-[14.5px] leading-[1.68] tracking-[-0.01em] text-[var(--text-secondary)] max-w-[58ch]">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Pied de cellule : Stack technique & action */}
                <div className="relative px-6 pb-6 sm:px-8 sm:pb-8 pt-2 space-y-5">
                  {project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-[2px] border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 font-mono-tech text-[11px] leading-none tracking-[0.02em] text-[var(--text-muted)] group-hover:border-white/[0.12] group-hover:text-[var(--text-secondary)] transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-2 font-sans-body text-[13.5px] font-medium tracking-[-0.01em] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                      <span>{labels.viewProject}</span>
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-[var(--text-secondary)] group-hover:border-white/[0.18] group-hover:bg-white/[0.06] group-hover:text-[var(--text-primary)] transition-all duration-200">
                        <Icon
                          icon={ArrowUpRightIcon}
                          size={13}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </span>

                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)]/45">
                      {indexLabel}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="max-w-xl border-l border-white/[0.1] pl-6 sm:pl-8 py-2 space-y-4">
          <p className="font-display text-xl font-medium tracking-tight text-[var(--text-primary)]">
            {labels.emptyTitle}
          </p>
          <p className="font-sans-body text-[15px] leading-[1.68] text-[var(--text-secondary)]">
            {labels.emptyDescription}
          </p>
          <button
            type="button"
            onClick={reset}
            className="btn-secondary cursor-pointer"
          >
            <span>{labels.resetFilters}</span>
          </button>
        </div>
      )}
    </div>
  );
}