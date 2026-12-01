export interface PortfolioDocument {
  slug: string;
  title: string;
  category: string;
  pageCount: number;
}

export const portfolioDocuments: readonly PortfolioDocument[] = [
  { slug: 'environment-presentation', title: 'Environment presentation', category: 'Sustainable design', pageCount: 26 },
  { slug: 'inclusivity-portfolio-tomori', title: 'Inclusivity portfolio — Tomori', category: 'Interior design', pageCount: 76 },
  { slug: 'o-h-tomori-e-portfolio', title: 'O. H. Tomori e-portfolio', category: 'Architecture design', pageCount: 35 },
  { slug: 'dr-fred-interiors', title: 'Dr Fred interiors', category: 'Interior renderings', pageCount: 17 },
  { slug: 'ogbara-bolarinwa-portfolio-2025', title: 'Ogbara Bolarinwa portfolio 2025', category: 'Architecture and interiors', pageCount: 46 },
];

export const pageImagePath = (document: PortfolioDocument, page: number) =>
  `/plan-pages/${document.slug}/page-${String(page).padStart(2, '0')}.jpg`;

export const pageThumbnailPath = (document: PortfolioDocument, page: number) =>
  `/plan-thumbnails/${document.slug}/page-${String(page).padStart(2, '0')}.jpg`;
