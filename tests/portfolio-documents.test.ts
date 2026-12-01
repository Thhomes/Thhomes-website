import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { join } from 'node:path';
import { portfolioDocuments } from '../src/lib/portfolio-documents.ts';

test('publishes every portfolio as page images without downloadable PDFs', () => {
  for (const document of portfolioDocuments) {
    const directory = join(process.cwd(), 'public', 'plan-pages', document.slug);
    const thumbnailDirectory = join(process.cwd(), 'public', 'plan-thumbnails', document.slug);
    const pages = readdirSync(directory).filter((file) => file.endsWith('.jpg'));
    const thumbnails = readdirSync(thumbnailDirectory).filter((file) => file.endsWith('.jpg'));

    assert.equal(pages.length, document.pageCount, `${document.slug} should have every page image`);
    assert.equal(thumbnails.length, document.pageCount, `${document.slug} should have every page thumbnail`);
    assert.equal(existsSync(join(process.cwd(), 'public', 'documents', `${document.slug}.pdf`)), false);
  }
});
