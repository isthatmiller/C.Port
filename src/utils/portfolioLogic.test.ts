import test from 'node:test';
import assert from 'node:assert/strict';
import { CREDENTIALS, PROJECTS } from '../data/portfolioData';
import {
  buildFocusPitchUrl,
  buildTailoredPitchUrl,
  filterAndOrderProjects,
  generateExecutiveBriefMarkdown,
  parsePortfolioParams
} from './portfolioLogic';

test('filterAndOrderProjects pins C.ARCH in data track and all track', () => {
  const allOrdered = filterAndOrderProjects(PROJECTS, 'all', '');
  assert.equal(allOrdered.length, 6);
  assert.equal(allOrdered[0].id, 'c-arch');

  const dataOrdered = filterAndOrderProjects(PROJECTS, 'data', '');
  assert.equal(dataOrdered.length, 2);
  assert.equal(dataOrdered[0].id, 'c-arch');
  assert.equal(dataOrdered[1].id, 'tradify');
});

test('filterAndOrderProjects pins BSM x MWM in strategy track and KU study in research track', () => {
  const strategyOrdered = filterAndOrderProjects(PROJECTS, 'strategy', '');
  assert.equal(strategyOrdered.length, 3);
  assert.equal(strategyOrdered[0].id, 'bsm-mwm');

  const researchOrdered = filterAndOrderProjects(PROJECTS, 'research', '');
  assert.equal(researchOrdered.length, 1);
  assert.equal(researchOrdered[0].id, 'ku-research');
});

test('filterAndOrderProjects searches across stack, MECE items, and problem text', () => {
  const bigQueryMatches = filterAndOrderProjects(PROJECTS, 'all', 'BigQuery');
  assert.equal(bigQueryMatches.length, 1);
  assert.equal(bigQueryMatches[0].id, 'c-arch');

  const adkarMatches = filterAndOrderProjects(PROJECTS, 'all', 'ADKAR');
  assert.equal(adkarMatches.length, 1);
  assert.equal(adkarMatches[0].id, 'bsm-mwm');

  const emptyMatches = filterAndOrderProjects(PROJECTS, 'all', 'nonexistent-keyword-xyz');
  assert.equal(emptyMatches.length, 0);
});

test('parsePortfolioParams and buildTailoredPitchUrl round-trip safely', () => {
  const url = buildTailoredPitchUrl('https://cecil.example', '/', {
    track: 'data',
    role: 'People Analytics Associate',
    org: 'Deloitte'
  });

  assert.equal(
    url,
    'https://cecil.example/?track=data&role=People+Analytics+Associate&org=Deloitte'
  );

  const parsed = parsePortfolioParams(new URL(url).search);
  assert.equal(parsed.track, 'data');
  assert.equal(parsed.role, 'People Analytics Associate');
  assert.equal(parsed.org, 'Deloitte');
  assert.equal(parsed.autostart, false);

  const focusUrl = buildFocusPitchUrl('https://cecil.example', '/', {
    focus: 'research',
    org: 'McKinsey'
  });
  assert.equal(focusUrl, 'https://cecil.example/?focus=research&org=McKinsey');
  const focusParsed = parsePortfolioParams(new URL(focusUrl).search);
  assert.equal(focusParsed.track, 'research');
  assert.equal(focusParsed.org, 'McKinsey');

  const invalidTrackParsed = parsePortfolioParams('?track=invalid&autostart=1');
  assert.equal(invalidTrackParsed.track, 'all');
  assert.equal(invalidTrackParsed.autostart, true);
});

test('generateExecutiveBriefMarkdown includes track heading, role context, and credentials', () => {
  const markdown = generateExecutiveBriefMarkdown(
    PROJECTS,
    CREDENTIALS,
    'strategy',
    'Operations Consultant',
    'Dalberg'
  );

  assert.match(markdown, /Management Consulting & Operations Track/);
  assert.match(markdown, /Operations Consultant \(Dalberg\)/);
  assert.match(markdown, /Betterment Shymalla Movement/);
  assert.match(markdown, /Deloitte Data Analytics Job Simulation/);
});
