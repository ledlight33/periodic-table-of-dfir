// Generates tools.json from the single source of truth (script.js).
// Run after any tool data change:  node scripts/build-tools-json.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'script.js'), 'utf8');

// Evaluate only the data declarations (everything before the runtime section)
const cut = src.indexOf('// State');
if (cut === -1) throw new Error('Could not find data/runtime boundary marker "// State" in script.js');
const data = new Function(src.slice(0, cut) + '; return { CATEGORIES, OS_LABELS, ELEMENTS, LICENSE };')();

const out = {
    meta: {
        name: 'The Periodic Table of DFIR',
        author: 'Marino Bekios',
        homepage: 'https://ledlight33.github.io/periodic-table-of-dfir/',
        repository: 'https://github.com/ledlight33/periodic-table-of-dfir',
        license: 'CC BY-NC 4.0 with attribution to Marino Bekios',
        licenseNote: 'Use inside any organization, including commercial ones, is free and needs no permission: internal reference, internal training, teaching, printing and sharing with your team. Permission is needed to sell it, to put it in a paid product or commercial service, or to use it in marketing.',
        trademarks: 'Independent project. Product names and trademarks belong to their owners. Listing does not imply affiliation or endorsement.',
        doi: '10.5281/zenodo.22667666',
        citation: 'Bekios, M. (2026). The Periodic Table of DFIR. Zenodo. https://doi.org/10.5281/zenodo.22667666',
        toolCount: data.ELEMENTS.length,
        generated: new Date().toISOString().slice(0, 10)
    },
    categories: data.CATEGORIES,
    licenses: data.LICENSE,
    platforms: data.OS_LABELS,
    tools: data.ELEMENTS.map(e => ({
        number: e.n,
        symbol: e.s,
        name: e.name,
        category: e.cat,
        license: e.l,
        platforms: e.os,
        url: e.url,
        description: e.d,
        ...(e.install ? { install: e.install } : {}),
        synthetic: e.cat === 'ai' || undefined
    }))
};

writeFileSync(join(root, 'tools.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`tools.json written - ${out.tools.length} tools`);
