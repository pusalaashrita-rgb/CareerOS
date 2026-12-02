import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import type { DatabaseSync } from 'node:sqlite';
import { db as defaultDb } from './db.js';
import { isGeminiConfigured } from './services/gemini.js';
import { createStudentsRouter } from './routes/students.js';
import { createDiscoverRouter } from './routes/discover.js';
import { createRoadmapRouter } from './routes/roadmap.js';
import { createResourcesRouter } from './routes/resources.js';
import { createLabRouter } from './routes/lab.js';
import { createAgentRouter } from './routes/agent.js';

export function createApp(database: DatabaseSync = defaultDb) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      geminiConfigured: isGeminiConfigured(),
    });
  });

  app.use('/api/students', createStudentsRouter(database));
  app.use('/api/discover', createDiscoverRouter(database));
  app.use('/api/roadmap', createRoadmapRouter(database));
  app.use('/api/resources', createResourcesRouter());
  app.use('/api/lab', createLabRouter(database));
  app.use('/api/agent', createAgentRouter(database));

  return app;
}

const isMain = process.argv[1] && process.argv[1].endsWith('index.ts');
if (isMain) {
  const port = Number(process.env.PORT) || 3001;
  const app = createApp();
  app.listen(port, () => {
    console.log(`Career Compass API running on http://localhost:${port}`);
  });
}
