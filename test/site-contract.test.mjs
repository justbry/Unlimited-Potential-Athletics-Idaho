import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), 'utf8');

test('planned public routes are implemented', () => {
  const routes = [
    'src/pages/index.astro',
    'src/pages/programs/index.astro',
    'src/pages/events/index.astro',
    'src/pages/volunteer.astro',
    'src/pages/partners.astro',
    'src/pages/donate.astro',
    'src/pages/contact.astro',
  ];

  for (const route of routes) {
    assert.equal(existsSync(join(root, route)), true, `${route} should exist`);
  }
});

test('content collections match the approved CMS scope', () => {
  const config = read('src/content.config.ts');

  for (const collection of ['programs', 'events', 'partners']) {
    assert.match(config, new RegExp(`const ${collection} = defineCollection`));
    assert.match(config, new RegExp(`\\b${collection},`));
  }

  for (const single of ['siteSettings', 'volunteer']) {
    assert.match(config, new RegExp(`const ${single} = defineCollection`));
    assert.match(config, new RegExp(`\\b${single},`));
  }
});

test('seed content provides launch-ready mission and CTA copy', () => {
  const settings = read('src/content/siteSettings/main.json');

  assert.match(settings, /Unlimited Potential Athletics/);
  assert.match(settings, /Get involved/);
  assert.match(settings, /Donate/);
});

test('sveltia cms is configured for github direct personal access token login', () => {
  const admin = read('public/admin/index.html');
  const config = read('public/admin/config.yml');

  assert.match(admin, /sveltia-cms/);
  assert.match(config, /backend:\s*\n\s*name:\s*github/);
  assert.doesNotMatch(config, /base_url|auth_endpoint|git-gateway|netlify/i);
  assert.match(config, /media_folder:\s*public\/uploads/);
});
