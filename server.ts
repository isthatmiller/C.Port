import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { CREDENTIALS, METHODOLOGY_PILLARS, PROJECTS, TRACK_CONFIG } from './src/data/portfolioData';
import { isValidTrack } from './src/utils/portfolioLogic';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const portFlagIndex = process.argv.indexOf('--port');
  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const cliPort = Number(process.argv[portFlagIndex + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  return Number(process.env.PORT) || 3000;
}

const PORT = resolvePort();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });
}

function buildPortfolioContext(): string {
  const projectSummaries = PROJECTS.map((p) => {
    const metrics = p.metrics.map((m) => `${m.label}: ${m.value}`).join('; ');
    const mece = p.meceTree
      .map((branch) => `${branch.branch} -> ${branch.items.join(', ')}`)
      .join(' | ');
    return [
      `ID: ${p.id} | Title: ${p.title} (${p.categoryLabel})`,
      `Subtitle: ${p.subtitle}`,
      `Metrics: ${metrics}`,
      `Problem: ${p.problem}`,
      `Intervention: ${p.intervention}`,
      `Impact: ${p.impact}`,
      `MECE Architecture: ${mece}`,
      `Stack: ${p.stack.join(', ')}`
    ].join('\n');
  }).join('\n\n---\n\n');

  const credentialLines = CREDENTIALS.map(
    (c) => `- [${c.type}, ${c.year}] ${c.title} — ${c.org}`
  ).join('\n');

  const pillarLines = METHODOLOGY_PILLARS.map(
    (m) => `- ${m.index}. ${m.title} (${m.subtitle}): ${m.description}`
  ).join('\n');

  return [
    'CANDIDATE PROFILE: Cecil Miller Otieno (cecilmillerotieno@gmail.com | +254 792 095 534 | https://www.linkedin.com/in/cecilmiller-otieno-503574406)',
    'Education: B.A. Counseling Psychology (4th Year, 2nd Class Upper), Kenyatta University.',
    'Core Thesis: Bridging behavioral psychology, quantitative data analytics (SQL, BigQuery, Python, Excel), and consulting strategy (MECE, Pyramid Principle, Prosci ADKAR, McKinsey 7S).',
    '',
    'METHODOLOGY PILLARS:',
    pillarLines,
    '',
    'CREDENTIALS:',
    credentialLines,
    '',
    'PORTFOLIO PROJECTS:',
    projectSummaries
  ].join('\n');
}

const PORTFOLIO_CONTEXT = buildPortfolioContext();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/portfolio/ask', async (req, res) => {
    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const rawTrack = typeof req.body?.track === 'string' ? req.body.track : 'all';
    const activeTrack = isValidTrack(rawTrack) ? rawTrack : 'all';

    if (!question || question.length < 3) {
      res.status(400).json({ error: 'Please enter a specific question about Cecil Miller’s work or background.' });
      return;
    }
    if (question.length > 600) {
      res.status(400).json({ error: 'Question must be under 600 characters.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Add GEMINI_API_KEY in Settings > Secrets to enable live AI portfolio interrogation.'
      });
      return;
    }

    try {
      const validIds = PROJECTS.map((p) => p.id);
      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        store: false,
        system_instruction: [
          'You are an executive portfolio briefing assistant representing Cecil Miller.',
          'Answer strictly using the verified portfolio dossier provided below. Never invent metrics, employers, degrees, or projects.',
          'Keep answers crisp, authoritative, and consulting-grade (2-4 concise sentences or tight bullets).',
          `Active viewer track context: ${TRACK_CONFIG[activeTrack].badge}.`,
          '',
          PORTFOLIO_CONTEXT
        ].join('\n'),
        input: question,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              answer: {
                type: 'string',
                description: 'Concise, grounded response answering the visitor question directly.'
              },
              referencedProjectIds: {
                type: 'array',
                items: { type: 'string' },
                description: `Up to 3 relevant project IDs from: ${validIds.join(', ')}`
              }
            },
            required: ['answer', 'referencedProjectIds']
          }
        }
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Received an empty response from the Gemini model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        answer?: string;
        referencedProjectIds?: string[];
      };

      const safeIds = Array.isArray(parsed.referencedProjectIds)
        ? parsed.referencedProjectIds.filter((id) => validIds.includes(id)).slice(0, 3)
        : [];

      res.json({
        answer: parsed.answer || 'No response text generated.',
        referencedProjectIds: safeIds
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected error communicating with Gemini API.';
      console.error('[portfolio/ask] Gemini error:', message);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/portfolio/pitch', async (req, res) => {
    const targetRole = typeof req.body?.targetRole === 'string' ? req.body.targetRole.trim() : '';
    const organization = typeof req.body?.organization === 'string' ? req.body.organization.trim() : '';
    const rawTrack = typeof req.body?.track === 'string' ? req.body.track : 'all';
    const track = isValidTrack(rawTrack) ? rawTrack : 'all';

    if (!targetRole || targetRole.length < 2) {
      res.status(400).json({ error: 'Please provide a target role (e.g. People Analytics Analyst).' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured. You can still generate and copy a tailored URL below, or add GEMINI_API_KEY in Settings > Secrets for AI pitch synthesis.'
      });
      return;
    }

    try {
      const validIds = PROJECTS.map((p) => p.id);
      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        store: false,
        system_instruction: [
          'You draft concise, high-signal executive fit summaries for Cecil Miller based strictly on verified portfolio facts.',
          'Never exaggerate or invent unverified experience.',
          '',
          PORTFOLIO_CONTEXT
        ].join('\n'),
        input: `Generate a tailored pitch brief for the role "${targetRole}"${organization ? ` at "${organization}"` : ''}, emphasizing the "${TRACK_CONFIG[track].badge}" track.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              executiveSummary: {
                type: 'string',
                description: 'Two-sentence executive positioning statement connecting Cecil Miller to the target role.'
              },
              whyFitPoints: {
                type: 'array',
                items: { type: 'string' },
                description: 'Exactly 3 crisp proof-backed bullet points linking specific projects/credentials to the role.'
              },
              recommendedProjectIds: {
                type: 'array',
                items: { type: 'string' },
                description: `2 to 3 most relevant project IDs from: ${validIds.join(', ')}`
              }
            },
            required: ['executiveSummary', 'whyFitPoints', 'recommendedProjectIds']
          }
        }
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Received an empty response from the Gemini model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        executiveSummary?: string;
        whyFitPoints?: string[];
        recommendedProjectIds?: string[];
      };

      res.json({
        executiveSummary: parsed.executiveSummary || '',
        whyFitPoints: Array.isArray(parsed.whyFitPoints) ? parsed.whyFitPoints.slice(0, 3) : [],
        recommendedProjectIds: Array.isArray(parsed.recommendedProjectIds)
          ? parsed.recommendedProjectIds.filter((id) => validIds.includes(id)).slice(0, 3)
          : []
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected error communicating with Gemini API.';
      console.error('[portfolio/pitch] Gemini error:', message);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/portfolio/scope', async (req, res) => {
    const organization = typeof req.body?.organization === 'string' ? req.body.organization.trim() : '';
    const problem = typeof req.body?.problem === 'string' ? req.body.problem.trim() : '';
    const direction = typeof req.body?.direction === 'string' ? req.body.direction.trim() : 'Synthesize';
    const rawTrack = typeof req.body?.track === 'string' ? req.body.track : 'all';
    const activeTrack = isValidTrack(rawTrack) ? rawTrack : 'all';

    if (!organization && !problem) {
      res.status(400).json({ error: 'Please enter an organization/role or a brief problem statement.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured.'
      });
      return;
    }

    try {
      const validIds = PROJECTS.map((p) => p.id);
      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        store: false,
        system_instruction: [
          'You are Cecil Miller Otieno’s 2-Minute Problem Scoper assistant.',
          'Generate a structured 3-part Pyramid Principle mini-brief strictly grounded in Cecil Miller’s actual portfolio: C.ARCH, Betterment Shymalla Movement × Make What Matters (BSM), Tradify & Axis OS, Kenyatta University APA Chapter 4 Research, Signal Reach, and Deloitte Data Analytics Job Simulation.',
          'Never fabricate metrics, credentials, or employers.',
          `Active focus discipline: ${TRACK_CONFIG[activeTrack].badge}. Requested direction: ${direction}.`,
          '',
          PORTFOLIO_CONTEXT
        ].join('\n'),
        input: `Organization / Role: "${organization || 'Prospective Consulting Team'}"\nProblem / Hiring Goal: "${problem || 'High-impact consulting and analytics support'}"`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              coreHypothesis: {
                type: 'string',
                description: '1-2 concise sentences stating the governing Pyramid Principle Core Hypothesis.'
              },
              firstDiagnosticMetric: {
                type: 'string',
                description: 'The exact first metric or segmentation check Cecil would inspect first.'
              },
              matchingProofOfWork: {
                type: 'string',
                description: '1-2 crisp sentences connecting specific verified deliverables (C.ARCH, BSM, Tradify/Axis, KU APA Research, Deloitte Simulation).'
              },
              referencedProjectIds: {
                type: 'array',
                items: { type: 'string' },
                description: `Up to 3 relevant project IDs from: ${validIds.join(', ')}`
              }
            },
            required: ['coreHypothesis', 'firstDiagnosticMetric', 'matchingProofOfWork', 'referencedProjectIds']
          }
        }
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Received an empty response from the Gemini model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        coreHypothesis?: string;
        firstDiagnosticMetric?: string;
        matchingProofOfWork?: string;
        referencedProjectIds?: string[];
      };

      const safeIds = Array.isArray(parsed.referencedProjectIds)
        ? parsed.referencedProjectIds.filter((id) => validIds.includes(id)).slice(0, 3)
        : [];

      res.json({
        coreHypothesis: parsed.coreHypothesis || '',
        firstDiagnosticMetric: parsed.firstDiagnosticMetric || '',
        matchingProofOfWork: parsed.matchingProofOfWork || '',
        referencedProjectIds: safeIds
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected error communicating with Gemini API.';
      console.error('[portfolio/scope] Gemini error:', message);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
  server.on('error', (err) => {
    console.error('HTTP server error:', err);
    process.exit(1);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
