import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CIVIC_DOCUMENTS, DEPARTMENT_EXEMPLARS } from './src/data/civicCorpus.ts';
import { param2Service } from './src/server/param2Service.ts';
import type { EmbeddingDimensions, RetrievalStrategy } from './src/types/civic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VALID_DIMS = new Set<number>([2048, 1024, 512, 256]);

function parseDimensions(raw: unknown): EmbeddingDimensions {
  const num = Number(raw);
  if (VALID_DIMS.has(num)) return num as EmbeddingDimensions;
  return 2048;
}

function parseStrategy(raw: unknown): RetrievalStrategy {
  return raw === 'single-vector' ? 'single-vector' : 'multi-view';
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/status', (_req, res) => {
    res.json({
      engineMode: param2Service.activeEngineMode,
      modelId: param2Service.activeModelId,
      nativeDimensions: param2Service.nativeDimensions,
      corpusCount: param2Service.getDocuments().length,
      departmentCount: DEPARTMENT_EXEMPLARS.length,
      supportedLanguagesCount: 23,
      supportedDimensions: [2048, 1024, 512, 256],
      llmCallsCount: 0
    });
  });

  app.get('/api/corpus', (_req, res) => {
    res.json({
      documents: param2Service.getDocuments(),
      departments: DEPARTMENT_EXEMPLARS,
      tickets: param2Service.getGrievanceTickets()
    });
  });

  app.post('/api/schemes', async (req, res) => {
    try {
      const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
      const passage = typeof req.body?.passage === 'string' ? req.body.passage.trim() : '';
      if (!title || !passage) {
        res.status(400).json({ error: 'Scheme title and official passage are required.' });
        return;
      }
      const docs = await param2Service.addCustomDocument({
        id: `custom-${Date.now()}`,
        title,
        regionalTitle:
          typeof req.body?.regionalTitle === 'string' && req.body.regionalTitle.trim()
            ? req.body.regionalTitle.trim()
            : title,
        category: req.body?.category || 'Legal Aid & Rights',
        documentLanguage:
          typeof req.body?.documentLanguage === 'string' && req.body.documentLanguage.trim()
            ? req.body.documentLanguage.trim()
            : 'English',
        authority:
          typeof req.body?.authority === 'string' && req.body.authority.trim()
            ? req.body.authority.trim()
            : 'State / Municipal Circular',
        benefitSummary: passage.slice(0, 160),
        passage,
        eligibility: ['Refer to indexed circular passage'],
        documentsRequired: ['Aadhaar Card / Citizen ID'],
        helpline: '112 / State Helpline',
        officialPortal: 'https://www.myscheme.gov.in'
      });
      res.json({ documents: docs, count: docs.length });
    } catch (error) {
      console.error('Error in /api/schemes:', error);
      res.status(500).json({ error: 'Failed to index custom scheme.' });
    }
  });

  app.post('/api/search', async (req, res) => {
    try {
      const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
      if (!query) {
        res.status(400).json({ error: 'Search query cannot be empty.' });
        return;
      }
      const dimensions = parseDimensions(req.body?.dimensions);
      const category = typeof req.body?.category === 'string' ? req.body.category : 'All';
      const strategy = parseStrategy(req.body?.strategy);
      const result = await param2Service.searchSchemes(query, dimensions, category, strategy);
      res.json(result);
    } catch (error) {
      console.error('Error in /api/search:', error);
      res.status(500).json({ error: 'Failed to execute semantic search.' });
    }
  });

  app.post('/api/route-grievance', async (req, res) => {
    try {
      const citizenText = typeof req.body?.citizenText === 'string' ? req.body.citizenText.trim() : '';
      if (!citizenText) {
        res.status(400).json({ error: 'Grievance text cannot be empty.' });
        return;
      }
      const wardOrDistrict =
        typeof req.body?.wardOrDistrict === 'string' ? req.body.wardOrDistrict : 'Citizen Helpdesk';
      const dimensions = parseDimensions(req.body?.dimensions);
      const saveToQueue = Boolean(req.body?.saveToQueue);

      const routed = await param2Service.routeGrievance(citizenText, wardOrDistrict, dimensions, saveToQueue);
      res.json({
        ...routed,
        tickets: param2Service.getGrievanceTickets()
      });
    } catch (error) {
      console.error('Error in /api/route-grievance:', error);
      res.status(500).json({ error: 'Failed to route citizen grievance.' });
    }
  });

  app.get('/api/evaluate', async (req, res) => {
    try {
      const dimensions = parseDimensions(req.query.dimensions);
      const strategy = parseStrategy(req.query.strategy);
      const summary = await param2Service.runEvaluation(dimensions, strategy);
      res.json(summary);
    } catch (error) {
      console.error('Error in /api/evaluate:', error);
      res.status(500).json({ error: 'Failed to run cross-lingual evaluation.' });
    }
  });

  app.get('/api/evaluate-matryoshka', async (req, res) => {
    try {
      const strategy = parseStrategy(req.query.strategy);
      const dimensions = parseDimensions(req.query.dimensions);
      const comparison = await param2Service.runMatryoshkaComparison(strategy, dimensions);
      res.json(comparison);
    } catch (error) {
      console.error('Error in /api/evaluate-matryoshka:', error);
      res.status(500).json({ error: 'Failed to run Matryoshka dimension comparison.' });
    }
  });

  app.get('/api/model-calls', (_req, res) => {
    res.json({
      modelId: param2Service.activeModelId,
      nativeDimensions: param2Service.nativeDimensions,
      engineMode: param2Service.activeEngineMode,
      llmCallsCount: 0,
      calls: param2Service.getModelCallLogs()
    });
  });

  const distPath = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distPath);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`JanSetu server running on http://0.0.0.0:${port}`);
  });
}

startServer();
