/**
 * Arama motorlarının okuduğu kimlik verisi (schema.org / JSON-LD).
 * Kişinin değişmeyen kimliği PERSON_ID'dir: ismail.ozyurt.dev de aynı kimliği
 * kullanır, böylece iki site tek bir İsmail Özyurt'a bağlanır.
 */
import site from '../data/site.json';
import type { Lang } from './i18n';

const HOME = `https://${site.domain}/`;
export const PERSON_ID = `${HOME}#ismail-ozyurt`;
const WEBSITE_ID = `${HOME}#website`;

const person = (lang: Lang) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: site.name,
  givenName: 'İsmail',
  familyName: 'Özyurt',
  alternateName: 'Ismail Ozyurt',
  url: HOME,
  image: `${HOME}images/portrait.jpg`,
  description: site.description[lang],
  jobTitle: lang === 'tr' ? 'Yazılımcı, CTO' : 'Software developer, CTO',
  email: `mailto:${site.email}`,
  worksFor: { '@type': 'Organization', name: 'Ceviz Biyoteknoloji', url: 'https://cevizbiotech.com/' },
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: lang === 'tr' ? 'Kütahya Sağlık Bilimleri Üniversitesi' : 'Kütahya Health Sciences University',
    url: 'https://ksbu.edu.tr/',
  },
  address: { '@type': 'PostalAddress', addressLocality: 'Kütahya', addressCountry: 'TR' },
  knowsAbout: ['Flutter', 'Firebase', 'Python', 'Computer Vision', 'Health Technology'],
  knowsLanguage: ['tr', 'en', 'it'],
  sameAs: [site.linkedin, site.github, 'https://ismail.ozyurt.dev/', site.orcid],
});

interface Page { lang: Lang; canonical: string; title: string; description: string; isHome: boolean; published?: string }

export function pageGraph({ lang, canonical, title, description, isHome, published }: Page) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': WEBSITE_ID, url: HOME, name: site.name, alternateName: site.domain, inLanguage: ['en', 'tr'], publisher: { '@id': PERSON_ID } },
      {
        '@type': isHome ? 'ProfilePage' : 'WebPage',
        '@id': `${canonical}#page`,
        url: canonical,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE_ID },
        [isHome ? 'mainEntity' : 'about']: { '@id': PERSON_ID },
      },
      ...(published ? [{
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: title.replace(` — ${site.name}`, ''),
        description,
        datePublished: published,
        inLanguage: lang,
        image: `${HOME}og.jpg`,
        mainEntityOfPage: { '@id': `${canonical}#page` },
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
      }] : []),
      person(lang),
    ],
  };
}
