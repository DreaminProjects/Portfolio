import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PROFILE, PROJECTS } from '../src/data/portfolioData.js';

const LIVE = {
  projecterp: 'https://projecterp-web.vercel.app',
  eventqueue: 'https://event-queue-frontend.vercel.app',
  kalpit: 'https://app.kalpitfilms.com',
  basecamp: 'https://www.youtube.com/@Business-Basecamp',
};

test('live projects link to their real endpoints', () => {
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
  assert.equal(byId['project-erp'].liveUrl, LIVE.projecterp);
  assert.equal(byId.eventqueue.liveUrl, LIVE.eventqueue);
  assert.equal(byId['kalpit-films'].liveUrl, LIVE.kalpit);
  assert.equal(byId['business-basecamp'].liveUrl, LIVE.basecamp);
  for (const p of PROJECTS.filter((x) => x.status === 'Live')) {
    assert.ok(p.liveUrl?.startsWith('https://'), `${p.id} live without URL`);
    assert.ok(p.links.some((l) => l.url === p.liveUrl), `${p.id} modal lacks live link`);
  }
});

test('unfinished work is labelled, never given a fake live link', () => {
  const ved = PROJECTS.find((p) => p.id === 'vedlingua');
  assert.equal(ved.status, 'In progress');
  assert.equal(ved.liveUrl, undefined);
});

test('truthful titles: partnership, never Producer; no invented metrics', () => {
  const all = JSON.stringify({ PROFILE, PROJECTS });
  assert.ok(!/Producer/.test(all));
  assert.ok(!/\b\d+K\+|\b\d+%|\$\d|users|revenue/i.test(all));
  assert.equal(PROFILE.github, 'https://github.com/DreaminProjects');
});

test('animation respects reduced motion', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /\.reveal-visible/);
});
