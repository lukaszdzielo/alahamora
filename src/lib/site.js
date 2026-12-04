// Ustawienia SEO wspólne dla całej strony.
//
// SITE_URL – pełny adres strony (z podkatalogiem, bez „/” na końcu). Potrzebny do
// adresów kanonicznych, mapy strony i obrazków OG (Facebook/Messenger chcą pełnych linków).
// Na docelowej domenie ustaw w workflow: NEXT_PUBLIC_SITE_URL=https://twojadomena.pl
//
// SITE_INDEX – czy wyszukiwarki mogą indeksować stronę (meta robots + robots.txt).
// Domyślnie NIE. Od 04.12 podgląd na GitHub Pages też jest noindex (decyzja Łukasza): Dormitorium
// to fikcyjny lokal pod prawdziwymi adresami – nie powinien trafiać do Google; do portfolio
// wchodzi się z linku. Włączenie: SITE_INDEX: '1' w env kroku build w .github/workflows/deploy.yml.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://lukaszdzielo.github.io/dormitorium').replace(/\/+$/, '');
export const SITE_INDEX = process.env.SITE_INDEX === '1';

export const SITE_NAME = 'Dormitorium';
export const SITE_DESCRIPTION =
  'Dormitorium – magiczna kawiarnia w Krakowie i Katowicach. Dymiące eliksiry, ruchome obrazy, przebrania czarodziejów i urodziny w zaczarowanym klimacie.';

// Pełny adres podstrony, np. abs('/krakow/') -> https://…/dormitorium/krakow/
export const abs = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

// Wspólne pola Open Graph. Next nie łączy obiektu openGraph z layoutu z tym z podstrony
// (podstrona zastępuje go w całości), więc każda podstrona dokleja te pola sama.
export const OG_BASE = { type: 'website', locale: 'pl_PL', siteName: SITE_NAME };
