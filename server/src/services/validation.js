import { z } from 'zod';
import { LANGS, PROVINCES, SECTIONS, STATUSES } from '../models/index.js';

const str = (max = 5000) => z.string().trim().max(max);
const list = (max = 30) => z.array(str(600)).max(max).transform((a) => a.filter(Boolean));

const httpsUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch {
      return false;
    }
  }, 'Must be a valid http(s) URL');

const langBlock = z
  .object({
    title: str(200).default(''),
    summary: str(600).default(''),
    meaning: str().default(''),
    why: str().default(''),
    example: str().default(''),
    allowed: list().default([]),
    notAllowed: list().default([]),
    consequences: str().default(''),
    exceptions: list().default([]),
    canDo: list().default([]),
    avoid: list().default([]),
    steps: list().default([]),
    factsNeeded: list().default([]),
  })
  .strict();

const reference = z
  .object({
    act: str(300).min(2, 'Act name is required'),
    section: str(120).default(''),
    jurisdiction: z.enum(['federal', ...PROVINCES]),
    url: httpsUrl,
    note: str(600).default(''),
  })
  .strict();

const provincialNote = z
  .object({
    province: z.enum(PROVINCES),
    act: str(300).default(''),
    text: z.object({ en: str(2000).default(''), roman: str(2000).default(''), ur: str(2000).default('') }).strict(),
  })
  .strict();

export const topicSchema = z
  .object({
    slug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{3,80}$/, 'Use 3-80 lowercase letters, numbers or dashes'),
    sections: z.array(z.enum(SECTIONS)).min(1, 'Choose at least one section'),
    category: str(80).default(''),
    icon: str(40).default('scale'),
    image: str(200).default(''),
    jurisdiction: z
      .object({
        level: z.enum(['federal', 'provincial', 'mixed']),
        provinces: z.array(z.enum(PROVINCES)).default([]),
      })
      .strict(),
    i18n: z.object(Object.fromEntries(LANGS.map((l) => [l, langBlock]))).strict(),
    references: z.array(reference).max(20).default([]),
    provincialNotes: z.array(provincialNote).max(10).default([]),
    keywords: z.array(str(80)).max(80).default([]),
    related: z.array(str(80)).max(10).default([]),
    status: z.enum(STATUSES),
    published: z.boolean().default(false),
    lastVerified: z.union([z.coerce.date(), z.null()]).default(null),
    verifiedBy: str(120).default(''),
    reviewNotes: str(2000).default(''),
    order: z.number().int().min(0).max(10000).default(100),
  })
  .strict()
  .superRefine((t, ctx) => {
    if (!t.i18n.en.title) ctx.addIssue({ code: 'custom', path: ['i18n', 'en', 'title'], message: 'English title is required' });
    if (t.jurisdiction.level === 'provincial' && t.jurisdiction.provinces.length === 0) {
      ctx.addIssue({ code: 'custom', path: ['jurisdiction', 'provinces'], message: 'Select the province(s) this applies to' });
    }
    if (t.published) {
      if (t.status === 'draft') {
        ctx.addIssue({ code: 'custom', path: ['status'], message: 'Drafts cannot be published. Choose a verification status.' });
      }
      if (t.references.length === 0) {
        ctx.addIssue({ code: 'custom', path: ['references'], message: 'Published articles need at least one official source' });
      }
    }
    if (t.status === 'verified') {
      if (!t.lastVerified) ctx.addIssue({ code: 'custom', path: ['lastVerified'], message: 'Verified articles need a last-verified date' });
      if (!t.verifiedBy) ctx.addIssue({ code: 'custom', path: ['verifiedBy'], message: 'Record who verified this article' });
    }
  });

export const categorySchema = z
  .object({
    slug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{2,60}$/),
    icon: str(40).default('scale'),
    order: z.number().int().min(0).max(10000).default(100),
    i18n: z
      .object(
        Object.fromEntries(
          LANGS.map((l) => [l, z.object({ name: str(120).default(''), description: str(400).default('') }).strict()]),
        ),
      )
      .strict(),
  })
  .strict()
  .refine((c) => c.i18n.en.name, { path: ['i18n', 'en', 'name'], message: 'English name is required' });

export const loginSchema = z
  .object({
    email: z.string().trim().toLowerCase().email().max(200),
    password: z.string().min(1).max(200),
  })
  .strict();

export const checkSchema = z
  .object({
    text: z.string().trim().min(8, 'Please describe the situation in a little more detail').max(1000),
    province: z.enum(PROVINCES).optional(),
    lang: z.enum(LANGS).default('en'),
  })
  .strict();

export function formatZodError(err) {
  return err.issues.map((i) => ({ path: i.path.join('.'), message: i.message }));
}

/** Drop database bookkeeping fields the admin UI sends back with an edited document. */
export function stripMeta(body = {}) {
  const { _id, __v, createdAt, updatedAt, ...rest } = body || {};
  return rest;
}
