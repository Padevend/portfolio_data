import { getCollection, type CollectionEntry } from 'astro:content';
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import type { Locale } from '../i18n/utils';

const reader = createReader(process.cwd(), keystaticConfig);

export async function getSiteSettings() {
  const data = await reader.singletons.siteSettings.read();
  return {
    fullName: data?.fullName || 'Pavel Mbah Ndam',
    shortName: data?.shortName || 'PAVEL.',
    monogram: data?.monogram || 'PMN',
    brandSignature: data?.brandSignature || 'Clever by nature. Engineered by design.',
    professionalTitleEn: data?.professionalTitleEn || 'AI & Data Engineering Student',
    professionalTitleFr: data?.professionalTitleFr || 'Étudiant en IA & Ingénierie des Données',
    locationEn: data?.locationEn || 'Yaoundé, Cameroon',
    locationFr: data?.locationFr || 'Yaoundé, Cameroun',
    availabilityEn: data?.availabilityEn || 'Open to research & internship opportunities',
    availabilityFr: data?.availabilityFr || 'Ouvert aux opportunités de recherche et stages',
    email: data?.email?.trim() || '',
    githubUrl: data?.githubUrl?.trim() || '',
    linkedinUrl: data?.linkedinUrl?.trim() || '',
    resumeUrl: data?.resumeUrl?.trim() || '',
    defaultLanguage: (data?.defaultLanguage === 'fr' ? 'fr' : 'en') as Locale,
    seoTitleEn: data?.seoTitleEn || 'Pavel Mbah Ndam — AI & Data Engineering Portfolio',
    seoTitleFr: data?.seoTitleFr || 'Pavel Mbah Ndam — Portfolio IA & Ingénierie des Données',
    seoDescriptionEn:
      data?.seoDescriptionEn ||
      'Personal portfolio of Pavel Mbah Ndam, AI and Data Engineering student exploring machine learning, data pipelines, and intelligent systems.',
    seoDescriptionFr:
      data?.seoDescriptionFr ||
      "Portfolio personnel de Pavel Mbah Ndam, étudiant en Intelligence Artificielle et Ingénierie des Données à l'ENSPY.",
  };
}

export async function getHomepageContent(locale: Locale) {
  const data = await reader.singletons.homepageContent.read();
  const block = locale === 'fr' ? data?.fr : data?.en;
  return block ?? null;
}

export async function getNavigationSettings() {
  const data = await reader.singletons.navigationSettings.read();
  return {
    items: data?.items ?? [
      { key: 'home' as const, labelEn: 'Home', labelFr: 'Accueil', visible: true },
      { key: 'projects' as const, labelEn: 'Projects', labelFr: 'Projets', visible: true },
      { key: 'skills' as const, labelEn: 'Skills', labelFr: 'Compétences', visible: true },
      { key: 'blog' as const, labelEn: 'Blog', labelFr: 'Blog', visible: true },
      { key: 'contact' as const, labelEn: 'Contact', labelFr: 'Contact', visible: true },
    ],
    showResumeButton: data?.showResumeButton ?? true,
  };
}

export type ProjectEntry = CollectionEntry<'projects'>;
export type PostEntry = CollectionEntry<'posts'>;
export type SkillEntry = CollectionEntry<'skills'>;
export type TestimonialEntry = CollectionEntry<'testimonials'>;
export type ExperienceEntry = CollectionEntry<'experiences'>;
export type EducationEntry = CollectionEntry<'education'>;

export async function getProjectsByLocale(locale: Locale): Promise<ProjectEntry[]> {
  const all = await getCollection('projects');
  return all
    .filter((entry) => entry.data.locale === locale)
    .sort((a, b) => a.data.displayOrder - b.data.displayOrder);
}

export async function getFeaturedProjects(locale: Locale): Promise<ProjectEntry[]> {
  const projects = await getProjectsByLocale(locale);
  return projects.filter((entry) => entry.data.featured);
}

export async function getProjectTranslationSlug(
  entry: ProjectEntry,
  targetLocale: Locale
): Promise<string | null> {
  if (!entry.data.translationKey) return null;
  const all = await getCollection('projects');
  const match = all.find(
    (item) =>
      item.data.locale === targetLocale &&
      item.data.translationKey === entry.data.translationKey
  );
  return match ? match.id : null;
}

export async function getPostsByLocale(locale: Locale): Promise<PostEntry[]> {
  const all = await getCollection('posts');
  return all
    .filter((entry) => entry.data.locale === locale)
    .sort(
      (a, b) =>
        b.data.publicationDate.getTime() - a.data.publicationDate.getTime()
    );
}

export async function getPostTranslationSlug(
  entry: PostEntry,
  targetLocale: Locale
): Promise<string | null> {
  if (!entry.data.translationKey) return null;
  const all = await getCollection('posts');
  const match = all.find(
    (item) =>
      item.data.locale === targetLocale &&
      item.data.translationKey === entry.data.translationKey
  );
  return match ? match.id : null;
}

export async function getRelatedPosts(
  current: PostEntry,
  locale: Locale,
  limit = 2
): Promise<PostEntry[]> {
  const posts = await getPostsByLocale(locale);
  const candidates = posts.filter((p) => p.id !== current.id);
  const sameCategory = candidates.filter(
    (p) => p.data.category === current.data.category
  );
  const others = candidates.filter(
    (p) => p.data.category !== current.data.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export async function getAllSkills(): Promise<SkillEntry[]> {
  const all = await getCollection('skills');
  return all.sort((a, b) => a.data.displayOrder - b.data.displayOrder);
}

export async function getVerifiedTestimonials(locale: Locale): Promise<TestimonialEntry[]> {
  const all = await getCollection('testimonials');
  return all.filter(
    (entry) =>
      entry.data.permissionConfirmed === true &&
      entry.data.locale === locale
  );
}

export async function getExperiences(): Promise<ExperienceEntry[]> {
  const all = await getCollection('experiences');
  return all.sort((a, b) => a.data.displayOrder - b.data.displayOrder);
}

export async function getEducation(): Promise<EducationEntry[]> {
  const all = await getCollection('education');
  return all.sort((a, b) => a.data.displayOrder - b.data.displayOrder);
}
