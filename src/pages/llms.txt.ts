import type { APIRoute } from 'astro';
import { localizeProject, projects } from '../data/projekty';
import { owner, siteCopy } from '../data/strona';
import { homePaths, privacyPaths, projectPaths, type Locale } from '../data/jezyki';

const projectLines = (locale: Locale, site: URL | undefined) =>
  projects.map((project) => {
    const localized = localizeProject(project, locale);
    const links = [localized.url, localized.repo].filter(Boolean).join(', ');
    const extra = links ? ` (${links})` : '';
    return `- [${localized.name}](${new URL(projectPaths(project.slug)[locale], site).href}): ${localized.tagline} Stack: ${localized.stack.join(', ')}.${extra}`;
  });

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const body = [
    `# ${owner.name}`,
    '',
    `> ${siteCopy.pl.meta.description}`,
    '',
    `${siteCopy.en.meta.description} English version: ${absolute(homePaths.en)}`,
    '',
    '## Prace',
    '',
    ...projectLines('pl', site),
    '',
    '## Work',
    '',
    ...projectLines('en', site),
    '',
    '## Kontakt',
    '',
    `- E-mail: ${owner.email}`,
    `- [GitHub](${owner.github})`,
    `- [LinkedIn](${owner.linkedin})`,
    '',
    '## Optional',
    '',
    `- [${siteCopy.pl.legal.privacy.label}](${absolute(privacyPaths.pl)})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
