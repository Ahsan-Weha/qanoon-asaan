import { Router } from 'express';
import mongoose from 'mongoose';
import { Category, Media, PROVINCES, SECTIONS, Topic } from '../models/index.js';
import { asyncHandler, HttpError } from '../middleware/index.js';
import { getPublicTopics, PUBLIC_FILTER } from '../services/topicCache.js';
import { looksLikeEmergency, rankTopics, tokenize } from '../services/matcher.js';
import { checkSchema } from '../services/validation.js';
import { META } from '../data/meta.js';
import { QUIZZES } from '../data/quizzes.js';

const router = Router();

const pick = (lang, block) => ({ title: block?.title || '', summary: block?.summary || '' });

export function toSummary(t) {
  return {
    slug: t.slug,
    sections: t.sections,
    category: t.category,
    icon: t.icon,
    image: t.image,
    jurisdiction: t.jurisdiction,
    i18n: { en: pick('en', t.i18n?.en), roman: pick('roman', t.i18n?.roman), ur: pick('ur', t.i18n?.ur) },
    status: t.status,
    lastVerified: t.lastVerified,
    updatedAt: t.updatedAt,
  };
}

export function toPublic(t) {
  const { _id, __v, published, reviewNotes, verifiedBy, createdAt, ...rest } = t;
  return { ...rest, verifiedBy: t.status === 'verified' ? verifiedBy : '' };
}

function appliesToProvince(topic, province) {
  if (!province) return true;
  if (topic.jurisdiction?.level !== 'provincial') return true;
  return topic.jurisdiction.provinces.includes(province);
}

router.get('/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

router.get('/meta', (_req, res) => {
  res.set('Cache-Control', 'public, max-age=300');
  res.json(META);
});

router.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    const [categories, topics] = await Promise.all([Category.find().sort({ order: 1 }).lean(), getPublicTopics()]);
    const counts = topics.reduce((acc, t) => {
      if (t.category) acc[t.category] = (acc[t.category] || 0) + 1;
      return acc;
    }, {});
    res.json(categories.map(({ _id, __v, ...c }) => ({ ...c, count: counts[c.slug] || 0 })));
  }),
);

router.get(
  '/topics',
  asyncHandler(async (req, res) => {
    const section = SECTIONS.includes(req.query.section) ? req.query.section : null;
    const category = typeof req.query.category === 'string' ? req.query.category : null;
    const province = PROVINCES.includes(req.query.province) ? req.query.province : null;
    const limit = Math.min(Number(req.query.limit) || 100, 100);
    let topics = await getPublicTopics();
    if (section) topics = topics.filter((t) => t.sections.includes(section));
    if (category) topics = topics.filter((t) => t.category === category);
    topics = topics.filter((t) => appliesToProvince(t, province));
    if (req.query.sort === 'recent') {
      topics = [...topics].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }
    res.json(topics.slice(0, limit).map(toSummary));
  }),
);

router.get(
  '/topics/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug).toLowerCase();
    const topic = await Topic.findOne({ ...PUBLIC_FILTER, slug }).lean();
    if (!topic) throw new HttpError(404, 'This guide was not found or is not published yet.');
    const [related, category] = await Promise.all([
      topic.related?.length ? Topic.find({ ...PUBLIC_FILTER, slug: { $in: topic.related } }).lean() : [],
      topic.category ? Category.findOne({ slug: topic.category }).lean() : null,
    ]);
    res.json({
      topic: toPublic(topic),
      related: related.map(toSummary),
      category: category ? { slug: category.slug, icon: category.icon, i18n: category.i18n } : null,
    });
  }),
);

router.get(
  '/search',
  asyncHandler(async (req, res) => {
    const q = String(req.query.q || '').slice(0, 300);
    if (!tokenize(q).length) return res.json({ query: q, results: [] });
    const topics = await getPublicTopics();
    const ranked = rankTopics(topics, q, { limit: 12, minScore: 1.5 });
    res.json({ query: q, results: ranked.map(({ topic, score }) => ({ ...toSummary(topic), score })) });
  }),
);

router.post(
  '/check',
  asyncHandler(async (req, res) => {
    const { text, province } = checkSchema.parse(req.body);
    const topics = await getPublicTopics();
    const ranked = rankTopics(topics, text, { limit: 6, minScore: 3 });
    const top = ranked[0]?.score || 0;
    const matches = ranked
      .filter((r) => r.score >= top * 0.45)
      .slice(0, 3)
      .map(({ topic, score }) => {
        const pub = toPublic(topic);
        return {
          ...pub,
          score,
          appliesToProvince: appliesToProvince(topic, province),
          provincialNote: province ? topic.provincialNotes?.find((n) => n.province === province) || null : null,
        };
      });
    const wordCount = tokenize(text).length;
    // Weak matches are never presented as answers — only as "guides you could look at".
    const suggestions = matches.length
      ? []
      : rankTopics(topics, text, { limit: 3, minScore: 1.5 }).map(({ topic }) => toSummary(topic));
    res.json({
      emergency: looksLikeEmergency(text),
      matches,
      suggestions,
      noMatch: matches.length === 0,
      needsMoreFacts: matches.length > 0 && (wordCount < 6 || matches.some((m) => m.i18n?.en?.factsNeeded?.length)),
    });
  }),
);

router.get('/quizzes', (_req, res) => {
  res.set('Cache-Control', 'public, max-age=300');
  res.json(QUIZZES);
});

router.get(
  '/media/:id',
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(404, 'Image not found');
    const media = await Media.findById(req.params.id).select('+data').lean();
    if (!media) throw new HttpError(404, 'Image not found');
    res.set({
      'Content-Type': media.contentType,
      'Cache-Control': 'public, max-age=604800, immutable',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Resource-Policy': 'cross-origin',
    });
    res.send(Buffer.from(media.data.buffer || media.data));
  }),
);

export default router;
