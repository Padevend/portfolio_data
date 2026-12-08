import { config, fields, collection, singleton } from '@keystatic/core';

const githubOwner = import.meta.env.PUBLIC_KEYSTATIC_GITHUB_OWNER;
const githubRepo = import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO;
const branchPrefix = import.meta.env.PUBLIC_KEYSTATIC_BRANCH_PREFIX;
const storageMode = import.meta.env.PUBLIC_KEYSTATIC_STORAGE_MODE;

const isGithubMode =
  storageMode === 'github' &&
  Boolean(githubOwner) &&
  Boolean(githubRepo) &&
  githubOwner !== 'your-github-username';

export default config({
  storage: isGithubMode
    ? {
        kind: 'github',
        repo: {
          owner: githubOwner!,
          name: githubRepo!,
        },
        ...(branchPrefix ? { branchPrefix } : {}),
      }
    : {
        kind: 'local',
      },
  ui: {
    brand: {
      name: 'PAVEL. CMS',
    },
    navigation: {
      Content: ['projects', 'posts', 'skills', 'experiences', 'education', 'testimonials'],
      Configuration: ['siteSettings', 'homepageContent', 'navigationSettings'],
    },
  },
  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'content', data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        locale: fields.select({
          label: 'Locale',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Français', value: 'fr' },
          ],
          defaultValue: 'en',
        }),
        translationKey: fields.text({
          label: 'Translation Key',
          description: 'Shared identifier linking English and French versions of the same project (e.g., omea).',
        }),
        description: fields.text({
          label: 'Short Description',
          multiline: true,
          validation: { isRequired: true },
        }),
        longDescription: fields.text({
          label: 'Long Description / Overview',
          multiline: true,
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Artificial Intelligence', value: 'Artificial Intelligence' },
            { label: 'Machine Learning', value: 'Machine Learning' },
            { label: 'Data Science', value: 'Data Science' },
            { label: 'Data Engineering', value: 'Data Engineering' },
            { label: 'Research', value: 'Research' },
            { label: 'Software & Tools', value: 'Software & Tools' },
          ],
          defaultValue: 'Artificial Intelligence',
        }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Exploring', value: 'exploring' },
            { label: 'In Progress', value: 'in-progress' },
            { label: 'Prototype', value: 'prototype' },
            { label: 'Completed', value: 'completed' },
            { label: 'Archived', value: 'archived' },
          ],
          defaultValue: 'exploring',
        }),
        featured: fields.checkbox({
          label: 'Featured on Homepage',
          defaultValue: false,
        }),
        displayOrder: fields.integer({
          label: 'Display Order',
          defaultValue: 10,
        }),
        thumbnail: fields.image({
          label: 'Thumbnail',
          directory: 'public/images/projects',
          publicPath: '/images/projects/',
        }),
        gallery: fields.array(
          fields.image({
            label: 'Gallery Image',
            directory: 'public/images/projects/gallery',
            publicPath: '/images/projects/gallery/',
          }),
          { label: 'Gallery' }
        ),
        technologies: fields.array(fields.text({ label: 'Technology' }), {
          label: 'Technologies',
          itemLabel: (props) => props.value || 'Technology',
        }),
        githubUrl: fields.url({ label: 'GitHub Repository URL' }),
        demoUrl: fields.url({ label: 'Live Demo URL' }),
        publicationDate: fields.date({ label: 'Publication / Documentation Date' }),
        problemStatement: fields.text({ label: 'Problem Statement', multiline: true }),
        objectives: fields.array(fields.text({ label: 'Objective' }), {
          label: 'Objectives',
          itemLabel: (props) => props.value || 'Objective',
        }),
        methodology: fields.text({ label: 'Methodology', multiline: true }),
        architecture: fields.text({ label: 'Architecture', multiline: true }),
        experiments: fields.text({ label: 'Experiments', multiline: true }),
        results: fields.text({ label: 'Results', multiline: true }),
        challenges: fields.text({ label: 'Challenges', multiline: true }),
        limitations: fields.text({ label: 'Limitations', multiline: true }),
        futureWork: fields.text({ label: 'Future Work', multiline: true }),
        seoTitle: fields.text({ label: 'SEO Title' }),
        seoDescription: fields.text({ label: 'SEO Description', multiline: true }),
        content: fields.markdoc({ label: 'Additional Research Notes (Markdoc)' }),
      },
    }),

    posts: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content', data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        locale: fields.select({
          label: 'Locale',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Français', value: 'fr' },
          ],
          defaultValue: 'en',
        }),
        translationKey: fields.text({
          label: 'Translation Key',
          description: 'Shared identifier linking English and French translations of the same article.',
        }),
        excerpt: fields.text({
          label: 'Excerpt',
          multiline: true,
          validation: { isRequired: true },
        }),
        coverImage: fields.image({
          label: 'Cover Image',
          directory: 'public/images/blog',
          publicPath: '/images/blog/',
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'AI & Machine Learning', value: 'AI & Machine Learning' },
            { label: 'Deep Learning', value: 'Deep Learning' },
            { label: 'Data Science', value: 'Data Science' },
            { label: 'Data Engineering', value: 'Data Engineering' },
            { label: 'Research Notes', value: 'Research Notes' },
            { label: 'Engineering Insights', value: 'Engineering Insights' },
          ],
          defaultValue: 'Research Notes',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value || 'Tag',
        }),
        publicationDate: fields.date({
          label: 'Publication Date',
          validation: { isRequired: true },
        }),
        updatedDate: fields.date({ label: 'Updated Date' }),
        author: fields.text({
          label: 'Author',
          defaultValue: 'Pavel Mbah Ndam',
        }),
        featured: fields.checkbox({
          label: 'Featured Article',
          defaultValue: false,
        }),
        readingTime: fields.integer({
          label: 'Reading Time (minutes)',
          defaultValue: 5,
        }),
        seoTitle: fields.text({ label: 'SEO Title' }),
        seoDescription: fields.text({ label: 'SEO Description', multiline: true }),
        references: fields.array(
          fields.object({
            title: fields.text({ label: 'Reference Title', validation: { isRequired: true } }),
            url: fields.url({ label: 'Reference URL' }),
            note: fields.text({ label: 'Note / Context' }),
          }),
          {
            label: 'References',
            itemLabel: (props) => props.fields.title.value || 'Reference',
          }
        ),
        content: fields.markdoc({ label: 'Article Body (Markdoc)' }),
      },
    }),

    skills: collection({
      label: 'Skills',
      slugField: 'name',
      path: 'src/content/skills/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Technology / Skill Name' } }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Artificial Intelligence', value: 'Artificial Intelligence' },
            { label: 'Machine Learning', value: 'Machine Learning' },
            { label: 'Data Science', value: 'Data Science' },
            { label: 'Data Engineering', value: 'Data Engineering' },
            { label: 'Programming', value: 'Programming' },
            { label: 'Tools & Infrastructure', value: 'Tools & Infrastructure' },
          ],
          defaultValue: 'Programming',
        }),
        descriptionEn: fields.text({ label: 'Description (English)', multiline: true }),
        descriptionFr: fields.text({ label: 'Description (French)', multiline: true }),
        learningStage: fields.select({
          label: 'Learning Stage',
          options: [
            { label: 'Foundational', value: 'foundational' },
            { label: 'Applied', value: 'applied' },
            { label: 'Exploring', value: 'exploring' },
          ],
          defaultValue: 'applied',
        }),
        featured: fields.checkbox({
          label: 'Featured on Homepage Preview',
          defaultValue: false,
        }),
        displayOrder: fields.integer({
          label: 'Display Order',
          defaultValue: 10,
        }),
      },
    }),

    testimonials: collection({
      label: 'Testimonials',
      slugField: 'person',
      path: 'src/content/testimonials/*',
      format: { data: 'yaml' },
      schema: {
        person: fields.slug({ name: { label: 'Person Name' } }),
        position: fields.text({ label: 'Position / Role', validation: { isRequired: true } }),
        organization: fields.text({ label: 'Organization', validation: { isRequired: true } }),
        relationship: fields.text({
          label: 'Relationship (e.g., Academic Supervisor, Internship Mentor)',
          validation: { isRequired: true },
        }),
        quote: fields.text({ label: 'Testimonial Quote', multiline: true, validation: { isRequired: true } }),
        portrait: fields.image({
          label: 'Optional Portrait',
          directory: 'public/images/testimonials',
          publicPath: '/images/testimonials/',
        }),
        permissionConfirmed: fields.checkbox({
          label: 'Explicit Publication Permission Confirmed',
          description: 'Must be checked for this testimonial to appear on the public site.',
          defaultValue: false,
        }),
        featured: fields.checkbox({
          label: 'Featured on Homepage',
          defaultValue: false,
        }),
        locale: fields.select({
          label: 'Locale',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Français', value: 'fr' },
          ],
          defaultValue: 'en',
        }),
      },
    }),

    experiences: collection({
      label: 'Experiences',
      slugField: 'organization',
      path: 'src/content/experiences/*',
      format: { data: 'yaml' },
      schema: {
        organization: fields.slug({ name: { label: 'Organization' } }),
        positionEn: fields.text({ label: 'Position (English)', validation: { isRequired: true } }),
        positionFr: fields.text({ label: 'Position (French)', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location' }),
        startDate: fields.text({ label: 'Start Date (e.g., July 2026)' }),
        endDate: fields.text({ label: 'End Date (e.g., August 2026)' }),
        descriptionEn: fields.text({ label: 'Description (English)', multiline: true }),
        descriptionFr: fields.text({ label: 'Description (French)', multiline: true }),
        responsibilitiesEn: fields.array(fields.text({ label: 'Responsibility (EN)' }), {
          label: 'Responsibilities (English)',
          itemLabel: (props) => props.value || 'Item',
        }),
        responsibilitiesFr: fields.array(fields.text({ label: 'Responsibility (FR)' }), {
          label: 'Responsibilities (French)',
          itemLabel: (props) => props.value || 'Item',
        }),
        technologies: fields.array(fields.text({ label: 'Technology' }), {
          label: 'Technologies',
          itemLabel: (props) => props.value || 'Technology',
        }),
        featured: fields.checkbox({ label: 'Featured on Homepage', defaultValue: true }),
        displayOrder: fields.integer({ label: 'Display Order', defaultValue: 10 }),
      },
    }),

    education: collection({
      label: 'Education',
      slugField: 'institution',
      path: 'src/content/education/*',
      format: { data: 'yaml' },
      schema: {
        institution: fields.slug({ name: { label: 'Institution' } }),
        degreeEn: fields.text({ label: 'Program / Studies (English)', validation: { isRequired: true } }),
        degreeFr: fields.text({ label: 'Program / Studies (French)', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location' }),
        startDate: fields.text({ label: 'Start Date' }),
        endDate: fields.text({ label: 'End Date (or Present)' }),
        descriptionEn: fields.text({ label: 'Description (English)', multiline: true }),
        descriptionFr: fields.text({ label: 'Description (French)', multiline: true }),
        highlightsEn: fields.array(fields.text({ label: 'Highlight (EN)' }), {
          label: 'Focus Areas (English)',
          itemLabel: (props) => props.value || 'Highlight',
        }),
        highlightsFr: fields.array(fields.text({ label: 'Highlight (FR)' }), {
          label: 'Focus Areas (French)',
          itemLabel: (props) => props.value || 'Highlight',
        }),
        featured: fields.checkbox({ label: 'Featured on Homepage', defaultValue: true }),
        displayOrder: fields.integer({ label: 'Display Order', defaultValue: 10 }),
      },
    }),
  },

  singletons: {
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/singletons/site-settings',
      format: { data: 'yaml' },
      schema: {
        fullName: fields.text({ label: 'Full Name', defaultValue: 'Pavel Mbah Ndam' }),
        shortName: fields.text({ label: 'Wordmark', defaultValue: 'PAVEL.' }),
        monogram: fields.text({ label: 'Monogram', defaultValue: 'PMN' }),
        brandSignature: fields.text({
          label: 'Brand Signature',
          defaultValue: 'Clever by nature. Engineered by design.',
        }),
        professionalTitleEn: fields.text({
          label: 'Professional Title (English)',
          defaultValue: 'AI & Data Engineering Student',
        }),
        professionalTitleFr: fields.text({
          label: 'Professional Title (French)',
          defaultValue: 'Étudiant en IA & Ingénierie des Données',
        }),
        locationEn: fields.text({ label: 'Location (English)', defaultValue: 'Yaoundé, Cameroon' }),
        locationFr: fields.text({ label: 'Location (French)', defaultValue: 'Yaoundé, Cameroun' }),
        availabilityEn: fields.text({
          label: 'Availability Indicator (English)',
          defaultValue: 'Open to research & internship opportunities',
        }),
        availabilityFr: fields.text({
          label: 'Availability Indicator (French)',
          defaultValue: 'Ouvert aux opportunités de recherche et stages',
        }),
        email: fields.text({
          label: 'Public Contact Email (leave empty until confirmed)',
        }),
        githubUrl: fields.url({ label: 'GitHub Profile URL' }),
        linkedinUrl: fields.url({ label: 'LinkedIn Profile URL' }),
        resumeUrl: fields.text({
          label: 'Résumé File Path or URL (e.g., /cv-pavel-mbah-ndam.pdf)',
        }),
        defaultLanguage: fields.select({
          label: 'Default Language',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Français', value: 'fr' },
          ],
          defaultValue: 'en',
        }),
        availableLanguages: fields.array(fields.text({ label: 'Language Code' }), {
          label: 'Available Languages',
        }),
        seoTitleEn: fields.text({ label: 'Default SEO Title (English)' }),
        seoTitleFr: fields.text({ label: 'Default SEO Title (French)' }),
        seoDescriptionEn: fields.text({ label: 'Default SEO Description (English)', multiline: true }),
        seoDescriptionFr: fields.text({ label: 'Default SEO Description (French)', multiline: true }),
      },
    }),

    homepageContent: singleton({
      label: 'Homepage Content',
      path: 'src/content/singletons/homepage-content',
      format: { data: 'yaml' },
      schema: {
        en: fields.object(
          {
            heroEyebrow: fields.text({ label: 'Hero Eyebrow' }),
            heroHeading: fields.text({ label: 'Hero Heading' }),
            heroDescription: fields.text({ label: 'Hero Description', multiline: true }),
            heroLocationMeta: fields.text({ label: 'Hero Location Metadata' }),
            aboutEyebrow: fields.text({ label: 'About Eyebrow' }),
            aboutHeading: fields.text({ label: 'About Heading' }),
            aboutBody: fields.text({ label: 'About Content', multiline: true }),
            aboutEducation: fields.text({ label: 'About Metadata: Education' }),
            aboutLocation: fields.text({ label: 'About Metadata: Location' }),
            aboutFocus: fields.text({ label: 'About Metadata: Main Focus' }),
            aboutInterests: fields.text({ label: 'About Metadata: Research Interests' }),
            interestsEyebrow: fields.text({ label: 'Interests Eyebrow' }),
            interestsHeading: fields.text({ label: 'Interests Heading' }),
            interestPillars: fields.array(
              fields.object({
                code: fields.text({ label: 'Code (A, B, C)' }),
                title: fields.text({ label: 'Title' }),
                topics: fields.text({ label: 'Topics' }),
                description: fields.text({ label: 'Explanation', multiline: true }),
              }),
              { label: 'Research Interest Pillars', itemLabel: (p) => p.fields.title.value || 'Pillar' }
            ),
            skillsEyebrow: fields.text({ label: 'Skills Preview Eyebrow' }),
            skillsHeading: fields.text({ label: 'Skills Preview Heading' }),
            projectsEyebrow: fields.text({ label: 'Featured Projects Eyebrow' }),
            projectsHeading: fields.text({ label: 'Featured Projects Heading' }),
            beyondEyebrow: fields.text({ label: 'Research & Experimentation Eyebrow' }),
            beyondHeading: fields.text({ label: 'Research & Experimentation Heading' }),
            beyondIntro: fields.text({ label: 'Research & Experimentation Intro', multiline: true }),
            beyondTopics: fields.array(
              fields.object({
                title: fields.text({ label: 'Topic Title' }),
                note: fields.text({ label: 'Concise Note', multiline: true }),
              }),
              { label: 'Experimentation Focus Areas', itemLabel: (p) => p.fields.title.value || 'Topic' }
            ),
            journeyEyebrow: fields.text({ label: 'Journey Eyebrow' }),
            journeyHeading: fields.text({ label: 'Journey Heading' }),
            recommendationsEyebrow: fields.text({ label: 'Recommendations Eyebrow' }),
            recommendationsHeading: fields.text({ label: 'Recommendations Heading' }),
            visionEyebrow: fields.text({ label: 'Vision Eyebrow' }),
            visionHeading: fields.text({ label: 'Vision Heading' }),
            visionBody: fields.text({ label: 'Vision Content', multiline: true }),
            ctaHeading: fields.text({ label: 'CTA Heading' }),
            ctaBody: fields.text({ label: 'CTA Content', multiline: true }),
          },
          { label: 'English Homepage Copy' }
        ),
        fr: fields.object(
          {
            heroEyebrow: fields.text({ label: 'Hero Eyebrow' }),
            heroHeading: fields.text({ label: 'Hero Heading' }),
            heroDescription: fields.text({ label: 'Hero Description', multiline: true }),
            heroLocationMeta: fields.text({ label: 'Hero Location Metadata' }),
            aboutEyebrow: fields.text({ label: 'About Eyebrow' }),
            aboutHeading: fields.text({ label: 'About Heading' }),
            aboutBody: fields.text({ label: 'About Content', multiline: true }),
            aboutEducation: fields.text({ label: 'About Metadata: Education' }),
            aboutLocation: fields.text({ label: 'About Metadata: Location' }),
            aboutFocus: fields.text({ label: 'About Metadata: Main Focus' }),
            aboutInterests: fields.text({ label: 'About Metadata: Research Interests' }),
            interestsEyebrow: fields.text({ label: 'Interests Eyebrow' }),
            interestsHeading: fields.text({ label: 'Interests Heading' }),
            interestPillars: fields.array(
              fields.object({
                code: fields.text({ label: 'Code (A, B, C)' }),
                title: fields.text({ label: 'Title' }),
                topics: fields.text({ label: 'Topics' }),
                description: fields.text({ label: 'Explanation', multiline: true }),
              }),
              { label: 'Research Interest Pillars', itemLabel: (p) => p.fields.title.value || 'Pillar' }
            ),
            skillsEyebrow: fields.text({ label: 'Skills Preview Eyebrow' }),
            skillsHeading: fields.text({ label: 'Skills Preview Heading' }),
            projectsEyebrow: fields.text({ label: 'Featured Projects Eyebrow' }),
            projectsHeading: fields.text({ label: 'Featured Projects Heading' }),
            beyondEyebrow: fields.text({ label: 'Research & Experimentation Eyebrow' }),
            beyondHeading: fields.text({ label: 'Research & Experimentation Heading' }),
            beyondIntro: fields.text({ label: 'Research & Experimentation Intro', multiline: true }),
            beyondTopics: fields.array(
              fields.object({
                title: fields.text({ label: 'Topic Title' }),
                note: fields.text({ label: 'Concise Note', multiline: true }),
              }),
              { label: 'Experimentation Focus Areas', itemLabel: (p) => p.fields.title.value || 'Topic' }
            ),
            journeyEyebrow: fields.text({ label: 'Journey Eyebrow' }),
            journeyHeading: fields.text({ label: 'Journey Heading' }),
            recommendationsEyebrow: fields.text({ label: 'Recommendations Eyebrow' }),
            recommendationsHeading: fields.text({ label: 'Recommendations Heading' }),
            visionEyebrow: fields.text({ label: 'Vision Eyebrow' }),
            visionHeading: fields.text({ label: 'Vision Heading' }),
            visionBody: fields.text({ label: 'Vision Content', multiline: true }),
            ctaHeading: fields.text({ label: 'CTA Heading' }),
            ctaBody: fields.text({ label: 'CTA Content', multiline: true }),
          },
          { label: 'French Homepage Copy' }
        ),
      },
    }),

    navigationSettings: singleton({
      label: 'Navigation Settings',
      path: 'src/content/singletons/navigation-settings',
      format: { data: 'yaml' },
      schema: {
        items: fields.array(
          fields.object({
            key: fields.select({
              label: 'Route Key',
              options: [
                { label: 'Home', value: 'home' },
                { label: 'Projects', value: 'projects' },
                { label: 'Skills', value: 'skills' },
                { label: 'Blog', value: 'blog' },
                { label: 'Contact', value: 'contact' },
              ],
              defaultValue: 'home',
            }),
            labelEn: fields.text({ label: 'Label (English)', validation: { isRequired: true } }),
            labelFr: fields.text({ label: 'Label (French)', validation: { isRequired: true } }),
            visible: fields.checkbox({ label: 'Visible in Navigation', defaultValue: true }),
          }),
          {
            label: 'Navigation Links',
            itemLabel: (props) => props.fields.labelEn.value || 'Link',
          }
        ),
        showResumeButton: fields.checkbox({
          label: 'Show Résumé Button in CTA when configured',
          defaultValue: true,
        }),
      },
    }),
  },
});
