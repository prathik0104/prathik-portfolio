import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_CHANNELS,
  EDUCATION_ITEMS,
  LEADERSHIP_ROLES,
  RESUME_FILE,
  SKILL_MODULES,
  WORK_EXPERIENCE,
  WORK_ITEMS,
} from '../data/portfolioData';
import {
  computeMagneticOffset,
  computeSpotlightCoords,
  filterWorkItems,
  findWorkItemById,
  formatCopyToast,
  getWorkCounts,
  isValidPdfBytes,
  resolveNavAction,
} from './portfolioLogic';

test('work items include 5 projects and 2 peer-reviewed publications with verified GitHub repos', () => {
  const counts = getWorkCounts(WORK_ITEMS);
  assert.equal(counts.all, 7);
  assert.equal(counts.project, 5);
  assert.equal(counts.publication, 2);

  const auditor = findWorkItemById(WORK_ITEMS, 'hiliving-ai-auditor');
  const roi = findWorkItemById(WORK_ITEMS, 'hiliving-marketing-roi');
  const billing = findWorkItemById(WORK_ITEMS, 'hiliving-marketing-billing');
  assert.equal(auditor?.githubUrl, 'https://github.com/prathik0104/Hiliving-AI-Auditor');
  assert.equal(roi?.githubUrl, 'https://github.com/prathik0104/hiliving-marketing-roi');
  assert.equal(billing?.githubUrl, 'https://github.com/prathik0104/Hiliving-Marketing-Billing');
  assert.equal(RESUME_FILE.url, '/assets/aistudio/PRATHIK_RESUME_2f6dda5e.pdf');
});

test('filterWorkItems filters accurately by category', () => {
  const projects = filterWorkItems(WORK_ITEMS, 'project');
  const publications = filterWorkItems(WORK_ITEMS, 'publication');
  const all = filterWorkItems(WORK_ITEMS, 'all');

  assert.equal(projects.length, 5);
  assert.ok(projects.every((item) => item.category === 'project'));

  assert.equal(publications.length, 2);
  assert.ok(publications.every((item) => item.category === 'publication'));

  assert.equal(all.length, 7);
});

test('findWorkItemById returns matching item or null', () => {
  const found = findWorkItemById(WORK_ITEMS, 'pub-scopus-aip-2025');
  assert.ok(found);
  assert.equal(found.badgeText, 'SCOPUS INDEXED');
  assert.equal(findWorkItemById(WORK_ITEMS, 'non-existent'), null);
  assert.equal(findWorkItemById(WORK_ITEMS, null), null);
});

test('computeSpotlightCoords clamps pointer positions within [0, 100]', () => {
  const rect = { left: 100, top: 200, width: 400, height: 200 };
  assert.deepEqual(computeSpotlightCoords(300, 300, rect), { xPercent: 50, yPercent: 50 });
  assert.deepEqual(computeSpotlightCoords(0, 0, rect), { xPercent: 0, yPercent: 0 });
  assert.deepEqual(computeSpotlightCoords(900, 900, rect), { xPercent: 100, yPercent: 100 });
  assert.deepEqual(computeSpotlightCoords(10, 10, { left: 0, top: 0, width: 0, height: 0 }), {
    xPercent: 50,
    yPercent: 50,
  });
});

test('computeMagneticOffset computes bounded symmetric shift', () => {
  const rect = { left: 0, top: 0, width: 200, height: 100 };
  assert.deepEqual(computeMagneticOffset(100, 50, rect, 6), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticOffset(200, 100, rect, 6), { x: 6, y: 6 });
  assert.deepEqual(computeMagneticOffset(0, 0, rect, 6), { x: -6, y: -6 });
});

test('resolveNavAction maps Publications link to work section with publication filter', () => {
  assert.deepEqual(resolveNavAction('publications'), {
    sectionId: 'work',
    workFilter: 'publication',
  });
  assert.deepEqual(resolveNavAction('work'), {
    sectionId: 'work',
    workFilter: 'all',
  });
  assert.deepEqual(resolveNavAction('experience'), {
    sectionId: 'experience',
  });
});

test('formatCopyToast creates accessible confirmation message', () => {
  assert.equal(
    formatCopyToast('Email', 'prathiks783@gmail.com'),
    'Email copied — prathiks783@gmail.com'
  );
});

test('isValidPdfBytes accepts %PDF- headers and rejects HTML or empty buffers', () => {
  const validPdf = new TextEncoder().encode('%PDF-1.5\n%...');
  const htmlRedirect = new TextEncoder().encode('<!doctype html><html>Login</html>');
  assert.equal(isValidPdfBytes(validPdf), true);
  assert.equal(isValidPdfBytes(htmlRedirect), false);
  assert.equal(isValidPdfBytes(new Uint8Array([0x25, 0x50])), false);
});

test('verified dataset completeness and zero certifications policy', () => {
  assert.equal(WORK_EXPERIENCE.length, 2);
  assert.equal(EDUCATION_ITEMS.length, 3);
  assert.equal(SKILL_MODULES.length, 4);
  assert.equal(LEADERSHIP_ROLES.length, 5);
  assert.equal(CONTACT_CHANNELS.length, 4);

  const serialized = JSON.stringify({
    WORK_ITEMS,
    WORK_EXPERIENCE,
    EDUCATION_ITEMS,
    SKILL_MODULES,
    LEADERSHIP_ROLES,
    CONTACT_CHANNELS,
  }).toLowerCase();
  assert.equal(serialized.includes('certification'), false);
});
