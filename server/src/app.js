import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { config } from './config.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import { errorHandler, notFound } from './middleware/index.js';
import { Category } from './models/index.js';
import { getPublicTopics } from './services/topicCache.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // Render / Vercel sit behind one proxy

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(
    cors({
      origin(origin, cb) {
        if (!origin || config.clientOrigins.includes(origin)) return cb(null, true);
        return cb(null, false);
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 600,
    }),
  );
  app.use(compression());
  app.use(express.json({ limit: '200kb' }));

  app.use(
    '/api',
    rateLimit({
      windowMs: 60 * 1000,
      limit: 300,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      message: { error: 'Too many requests. Please slow down.' },
    }),
  );
  app.use(
    '/api/check',
    rateLimit({ windowMs: 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false, message: { error: 'Too many checks. Please wait a minute.' } }),
  );

  app.get('/', (_req, res) => res.json({ name: 'Qanoon Asaan API', docs: '/api/health' }));

  // SEO sitemap of all public pages (SITE_URL = the public frontend address).
  app.get('/sitemap.xml', async (_req, res, next) => {
    try {
      const site = (process.env.SITE_URL || config.clientOrigins[0]).replace(/\/$/, '');
      const [topics, categories] = await Promise.all([getPublicTopics(), Category.find().select('slug').lean()]);
      const paths = ['/', '/rights', '/laws', '/police', '/crimes', '/check', '/quiz', '/about',
        ...categories.map((c) => `/laws/${c.slug}`), ...topics.map((t) => `/guide/${t.slug}`)];
      const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
        .map((p) => `  <url><loc>${esc(site + p)}</loc></url>`)
        .join('\n')}\n</urlset>`;
      res.type('application/xml').set('Cache-Control', 'public, max-age=3600').send(xml);
    } catch (err) {
      next(err);
    }
  });
  app.use('/api', publicRoutes);
  app.use('/api', adminRoutes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
