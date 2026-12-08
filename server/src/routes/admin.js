import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { config } from '../config.js';
import { Admin, Category, Media, Topic, STATUSES } from '../models/index.js';
import { asyncHandler, HttpError, requireAdmin } from '../middleware/index.js';
import { categorySchema, loginSchema, stripMeta, topicSchema } from '../services/validation.js';
import { invalidateTopicCache } from '../services/topicCache.js';

const router = Router();

// ---------- Auth ----------
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many sign-in attempts. Please wait 15 minutes and try again.' },
});

// Used so that a missing account takes as long to reject as a wrong password.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

router.post(
  '/auth/login',
  loginLimiter,
  asyncHandler(async (req, res) => {
    const { email, password } = loginSchema.parse(req.body);
    const admin = await Admin.findOne({ email });
    const ok = await bcrypt.compare(password, admin?.passwordHash || DUMMY_HASH);
    if (!admin || !ok) throw new HttpError(401, 'Incorrect email or password');
    admin.lastLoginAt = new Date();
    await admin.save();
    const token = jwt.sign({ email: admin.email, name: admin.name }, config.jwtSecret, {
      subject: String(admin._id),
      expiresIn: config.jwtExpiresIn,
      algorithm: 'HS256',
    });
    res.json({ token, admin: { email: admin.email, name: admin.name } });
  }),
);

router.get('/auth/me', requireAdmin, (req, res) => res.json({ admin: req.admin }));

// Everything below requires a signed-in admin.
router.use('/admin', requireAdmin);

// ---------- Stats ----------
router.get(
  '/admin/stats',
  asyncHandler(async (_req, res) => {
    const [byStatus, published, total, categories, media] = await Promise.all([
      Topic.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
      Topic.countDocuments({ published: true }),
      Topic.countDocuments(),
      Category.countDocuments(),
      Media.countDocuments(),
    ]);
    const status = Object.fromEntries(STATUSES.map((s) => [s, 0]));
    byStatus.forEach((r) => (status[r._id] = r.n));
    res.json({ total, published, status, categories, media });
  }),
);

// ---------- Topics ----------
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get(
  '/admin/topics',
  asyncHandler(async (req, res) => {
    const filter = {};
    if (STATUSES.includes(req.query.status)) filter.status = req.query.status;
    if (typeof req.query.section === 'string' && req.query.section) filter.sections = req.query.section;
    if (typeof req.query.q === 'string' && req.query.q.trim()) {
      const rx = new RegExp(escapeRegex(req.query.q.trim().slice(0, 100)), 'i');
      filter.$or = [{ slug: rx }, { 'i18n.en.title': rx }, { 'i18n.roman.title': rx }, { 'i18n.ur.title': rx }];
    }
    const topics = await Topic.find(filter)
      .select('slug sections category status published lastVerified verifiedBy updatedAt i18n.en.title references jurisdiction')
      .sort({ updatedAt: -1 })
      .lean();
    res.json(topics.map((t) => ({ ...t, referenceCount: t.references?.length || 0, references: undefined })));
  }),
);

router.get(
  '/admin/topics/:id',
  asyncHandler(async (req, res) => {
    const topic = await Topic.findById(req.params.id).lean();
    if (!topic) throw new HttpError(404, 'Topic not found');
    res.json(topic);
  }),
);

router.post(
  '/admin/topics',
  asyncHandler(async (req, res) => {
    const data = topicSchema.parse(stripMeta(req.body));
    const topic = await Topic.create(data);
    invalidateTopicCache();
    res.status(201).json(topic);
  }),
);

router.put(
  '/admin/topics/:id',
  asyncHandler(async (req, res) => {
    const data = topicSchema.parse(stripMeta(req.body));
    const topic = await Topic.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!topic) throw new HttpError(404, 'Topic not found');
    invalidateTopicCache();
    res.json(topic);
  }),
);

const reviewSchema = z
  .object({
    status: z.enum(STATUSES),
    lastVerified: z.union([z.coerce.date(), z.null()]).optional(),
    verifiedBy: z.string().trim().max(120).optional(),
    published: z.boolean().optional(),
  })
  .strict();

router.patch(
  '/admin/topics/:id/review',
  asyncHandler(async (req, res) => {
    const body = reviewSchema.parse(req.body);
    const topic = await Topic.findById(req.params.id);
    if (!topic) throw new HttpError(404, 'Topic not found');
    if (body.status === 'verified') {
      topic.lastVerified = body.lastVerified || new Date();
      topic.verifiedBy = body.verifiedBy || topic.verifiedBy || req.admin.name || req.admin.email;
    }
    topic.status = body.status;
    if (typeof body.published === 'boolean') topic.published = body.published;
    if (topic.published && topic.status === 'draft') throw new HttpError(400, 'Drafts cannot be published.');
    if (topic.published && topic.references.length === 0) {
      throw new HttpError(400, 'Add at least one official source before publishing.');
    }
    await topic.save();
    invalidateTopicCache();
    res.json(topic);
  }),
);

router.delete(
  '/admin/topics/:id',
  asyncHandler(async (req, res) => {
    const topic = await Topic.findByIdAndDelete(req.params.id);
    if (!topic) throw new HttpError(404, 'Topic not found');
    invalidateTopicCache();
    res.status(204).end();
  }),
);

// ---------- Categories ----------
router.get(
  '/admin/categories',
  asyncHandler(async (_req, res) => {
    res.json(await Category.find().sort({ order: 1 }).lean());
  }),
);

router.post(
  '/admin/categories',
  asyncHandler(async (req, res) => {
    res.status(201).json(await Category.create(categorySchema.parse(stripMeta(req.body))));
  }),
);

router.put(
  '/admin/categories/:id',
  asyncHandler(async (req, res) => {
    const data = categorySchema.parse(stripMeta(req.body));
    const existing = await Category.findById(req.params.id);
    if (!existing) throw new HttpError(404, 'Category not found');
    if (existing.slug !== data.slug) {
      await Topic.updateMany({ category: existing.slug }, { category: data.slug });
      invalidateTopicCache();
    }
    Object.assign(existing, data);
    await existing.save();
    res.json(existing);
  }),
);

router.delete(
  '/admin/categories/:id',
  asyncHandler(async (req, res) => {
    const cat = await Category.findById(req.params.id);
    if (!cat) throw new HttpError(404, 'Category not found');
    const inUse = await Topic.countDocuments({ category: cat.slug });
    if (inUse) throw new HttpError(409, `This category is used by ${inUse} topic(s). Move them first.`);
    await cat.deleteOne();
    res.status(204).end();
  }),
);

// ---------- Media (illustrations) ----------
const ALLOWED_TYPES = { 'image/png': [0x89, 0x50, 0x4e, 0x47], 'image/jpeg': [0xff, 0xd8, 0xff], 'image/webp': [0x52, 0x49, 0x46, 0x46] };
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: config.maxUploadBytes, files: 1 },
  fileFilter: (_req, file, cb) =>
    ALLOWED_TYPES[file.mimetype] ? cb(null, true) : cb(new HttpError(400, 'Only PNG, JPEG or WebP images are allowed')),
});

router.get(
  '/admin/media',
  asyncHandler(async (_req, res) => {
    res.json(await Media.find().sort({ createdAt: -1 }).lean());
  }),
);

router.post(
  '/admin/media',
  upload.single('file'),
  asyncHandler(async (req, res) => {
    if (!req.file) throw new HttpError(400, 'Choose an image to upload');
    const magic = ALLOWED_TYPES[req.file.mimetype];
    if (!magic.every((b, i) => req.file.buffer[i] === b)) throw new HttpError(400, 'File content does not match its type');
    const media = await Media.create({
      filename: req.file.originalname.slice(0, 120),
      contentType: req.file.mimetype,
      size: req.file.size,
      data: req.file.buffer,
      alt: String(req.body.alt || '').slice(0, 200),
    });
    const { data, ...meta } = media.toObject();
    res.status(201).json(meta);
  }),
);

router.delete(
  '/admin/media/:id',
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(404, 'Image not found');
    await Media.findByIdAndDelete(req.params.id);
    res.status(204).end();
  }),
);

export default router;
