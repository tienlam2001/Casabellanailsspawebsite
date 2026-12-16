#!/usr/bin/env node
/**
 * Bake the NailPOS service menu into src/data/nailposMenu.json (read-only fetch).
 * On any failure the existing JSON is kept and the script exits 0 with a warning.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  NAILPOS_PATH,
  NAILPOS_PROJECT,
  NAILPOS_URL,
  fetchNailposMenu,
} from '../src/utils/nailposMenu.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outFile = path.join(root, 'src/data/nailposMenu.json');

const summarize = (categories) => {
  const services = categories.reduce((sum, c) => sum + c.services.length, 0);
  const inSalon = categories.reduce((sum, c) => sum + c.services.filter((s) => s.inSalonOnly).length, 0);
  return { categories: categories.length, services, inSalon };
};

const keepExisting = async (reason) => {
  console.warn(`[sync-nailpos-menu] WARNING: ${reason}. Keeping existing ${path.relative(root, outFile)}.`);
  try {
    const existing = JSON.parse(await readFile(outFile, 'utf8'));
    const counts = summarize(existing.categories || []);
    console.warn(
      `[sync-nailpos-menu] Existing menu (fetched ${existing.fetchedAt}): ${counts.categories} categories, ${counts.services} services (${counts.inSalon} in-salon only).`,
    );
  } catch {
    console.warn('[sync-nailpos-menu] No readable existing menu file found.');
  }
  process.exit(0);
};

let categories;
try {
  categories = await fetchNailposMenu();
} catch (error) {
  await keepExisting(`fetch failed (${error?.message || error})`);
}

const counts = summarize(categories);
if (!counts.categories || !counts.services) {
  await keepExisting('fetched menu was empty');
}

const payload = {
  source: NAILPOS_URL,
  project: NAILPOS_PROJECT,
  path: NAILPOS_PATH,
  fetchedAt: new Date().toISOString(),
  categories,
};

await writeFile(outFile, `${JSON.stringify(payload, null, 2)}\n`);
console.log(
  `[sync-nailpos-menu] Wrote ${path.relative(root, outFile)}: ${counts.categories} categories, ${counts.services} services (${counts.inSalon} in-salon only).`,
);
for (const category of categories) {
  const inSalon = category.services.filter((s) => s.inSalonOnly).length;
  console.log(`  ${category.order}. ${category.name}: ${category.services.length}${inSalon ? ` (${inSalon} in-salon)` : ''}`);
}
