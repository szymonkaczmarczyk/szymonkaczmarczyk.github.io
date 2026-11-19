import { owner, siteCopy, siteUrl } from './strona';
import { homePaths, localeMeta, projectPaths, type Locale } from './jezyki';
import type { LocalizedProject } from './projekty';

export type SchemaNode = Record<string, unknown>;

const personId = `${siteUrl}/#osoba`;
const websiteId = `${siteUrl}/#strona`;

export const siteSchema = (locale: Locale): SchemaNode[] => [
  {
    '@type': 'Person',
    '@id': personId,
    name: owner.name,
    url: new URL(homePaths[locale], siteUrl).href,
    email: `mailto:${owner.email}`,
    sameAs: [owner.github, owner.linkedin],
  },
  {
    '@type': 'WebSite',
    '@id': websiteId,
    name: owner.name,
    url: siteUrl,
    description: siteCopy[locale].meta.description,
    inLanguage: localeMeta[locale].htmlLang,
    author: { '@id': personId },
  },
];

export const projectSchema = (project: LocalizedProject, locale: Locale): SchemaNode => ({
  '@type': 'CreativeWork',
  name: project.name,
  description: project.tagline,
  genre: project.kind,
  url: new URL(projectPaths(project.slug)[locale], siteUrl).href,
  inLanguage: localeMeta[locale].htmlLang,
  keywords: project.stack.join(', '),
  author: { '@id': personId },
  isPartOf: { '@id': websiteId },
  sameAs: [project.url, project.repo].filter(Boolean),
});

export const serializeSchema = (nodes: SchemaNode[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replaceAll('<', '\\u003c');
