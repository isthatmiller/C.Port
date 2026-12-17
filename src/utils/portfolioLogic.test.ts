import test from 'node:test';
import assert from 'node:assert/strict';
import { CREDENTIALS, PROJECTS } from '../data/portfolioData';
import {
  getExcelFormulaSpec,
  MECE_DROP_OFF_TREE,
  runWorkforceSqlStep,
  WORKFORCE_DATASET
} from './microLabLogic';
import {
  buildFocusPitchUrl,
  buildGroundedProblemScope,
  buildScopeMailtoUrl,
  buildTailoredPitchUrl,
  filterAndOrderProjects,
  generateExecutiveBriefMarkdown,
  parsePortfolioParams
} from './portfolioLogic';
import {
  getTourProgressPct,
  nextTourStep,
  prevTourStep,
  WALKTHROUGH_STEPS
} from './tourLogic';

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

test('generateExecutiveBriefMarkdown includes updated contact info, track heading, and credentials', () => {
  const markdown = generateExecutiveBriefMarkdown(
    PROJECTS,
    CREDENTIALS,
    'strategy',
    'Operations Consultant',
    'Dalberg'
  );

  assert.match(markdown, /cecilmillerotieno@gmail\.com/);
  assert.match(markdown, /0792 095 534 \/ \+254 792 095 534/);
  assert.match(markdown, /cecilmiller-otieno-503574406/);
  assert.match(markdown, /Management Consulting & Operations Track/);
  assert.match(markdown, /Operations Consultant \(Dalberg\)/);
  assert.match(markdown, /Betterment Shymalla Movement/);
  assert.match(markdown, /Deloitte Data Analytics Job Simulation/);
  assert.match(markdown, /Chess National Championships/);
});

test('Micro-Lab SQL transformations, Excel formulas, and MECE branches produce valid grounded outputs', () => {
  assert.equal(WORKFORCE_DATASET.length, 6);

  const allRows = runWorkforceSqlStep('all');
  assert.equal(allRows.rows.length, 6);

  const filtered = runWorkforceSqlStep('filter');
  assert.equal(filtered.rows.length, 3);
  assert.equal(filtered.rows[0].employee, 'K. Kiprop');

  const aggregated = runWorkforceSqlStep('aggregate');
  assert.equal(aggregated.rows.length, 4);
  assert.equal(aggregated.rows[0].department, 'Sales');
  assert.equal(aggregated.rows[0].highRiskCount, 2);

  const insight = runWorkforceSqlStep('insight');
  assert.equal(insight.rows.length, 2);
  assert.match(String(insight.rows[0].recommendedAction), /Onboarding/);

  assert.equal(getExcelFormulaSpec('xlookup').resultValue, 'High');
  assert.equal(getExcelFormulaSpec('sumifs').resultValue, '1.8 yrs');
  assert.equal(getExcelFormulaSpec('if').resultValue, 'Priority Onboarding');

  assert.equal(MECE_DROP_OFF_TREE.branches.length, 3);
  for (const branch of MECE_DROP_OFF_TREE.branches) {
    assert.ok(branch.drivers.length >= 3);
    assert.ok(branch.kpiLabel.length > 0);
  }
});

test('buildGroundedProblemScope and buildScopeMailtoUrl structure 3-part brief with real email', () => {
  const scope = buildGroundedProblemScope(
    'Deloitte People Analytics',
    'High attrition in messy HR spreadsheets',
    'data',
    'Evaluate Fit'
  );
  assert.ok(scope.coreHypothesis.includes('Deloitte People Analytics'));
  assert.ok(scope.matchingProofOfWork.includes('C.ARCH'));
  assert.ok(scope.referencedProjectIds.includes('c-arch'));

  const mailto = buildScopeMailtoUrl(
    'Deloitte People Analytics',
    'High attrition in messy HR spreadsheets',
    scope
  );
  assert.ok(mailto.startsWith('mailto:cecilmillerotieno@gmail.com?subject='));
  assert.ok(decodeURIComponent(mailto).includes('1) Core Hypothesis:'));
  assert.ok(decodeURIComponent(mailto).includes('2) First Diagnostic Metric:'));
  assert.ok(decodeURIComponent(mailto).includes('3) Matching Proof-of-Work:'));
});

test('WALKTHROUGH_STEPS and tour navigation helpers progress cleanly across 4 steps', () => {
  assert.equal(WALKTHROUGH_STEPS.length, 4);
  assert.deepEqual(
    WALKTHROUGH_STEPS.map((s) => s.targetId),
    ['top', 'selected-work', 'micro-lab', 'smart-insights']
  );
  assert.equal(WALKTHROUGH_STEPS[2].requiredMicroLabTab, 'excel');

  assert.equal(nextTourStep(0), 1);
  assert.equal(nextTourStep(2), 3);
  assert.equal(nextTourStep(3), null);
  assert.equal(prevTourStep(0), 0);
  assert.equal(prevTourStep(3), 2);
  assert.equal(getTourProgressPct(0), 25);
  assert.equal(getTourProgressPct(3), 100);
});
