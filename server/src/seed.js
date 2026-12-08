import bcrypt from 'bcryptjs';
import { pathToFileURL } from 'node:url';
import { Admin, Category, Topic } from './models/index.js';
import { CATEGORIES } from './data/categories.js';
import { POLICE_TOPICS } from './data/topics-police.js';
import { RIGHTS_TOPICS } from './data/topics-rights.js';
import { PEOPLE_TOPICS } from './data/topics-people.js';
import { LAW_TOPICS } from './data/topics-laws.js';
import { CRIME_TOPICS } from './data/topics-crimes.js';

// Seed content is published as "needs_verification": it was prepared from the official
// texts listed in each reference, but it must be checked by a qualified legal reviewer
// (who then marks it "verified" with a date in the admin panel).
export const SEED_TOPICS = [...POLICE_TOPICS, ...RIGHTS_TOPICS, ...PEOPLE_TOPICS, ...LAW_TOPICS, ...CRIME_TOPICS].map((t) => ({
  status: 'needs_verification',
  published: true,
  lastVerified: null,
  reviewNotes: 'Initial content prepared from official sources. Needs review by a qualified lawyer before marking as verified.',
  provincialNotes: [],
  ...t,
}));

async function ensureAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    if (!(await Admin.exists({}))) console.warn('No admin account: set ADMIN_EMAIL and ADMIN_PASSWORD, then restart or run "npm run seed".');
    return;
  }
  if (password.length < 10) throw new Error('ADMIN_PASSWORD must be at least 10 characters');
  const existing = await Admin.findOne({ email });
  if (existing) {
    // ADMIN_PASSWORD in the environment is the source of truth: change it there and restart.
    if (!(await bcrypt.compare(password, existing.passwordHash))) {
      existing.passwordHash = await bcrypt.hash(password, 12);
      await existing.save();
      console.log(`Updated password for admin ${email} from ADMIN_PASSWORD`);
    }
    return;
  }
  await Admin.create({ email, name: process.env.ADMIN_NAME || 'Admin', passwordHash: await bcrypt.hash(password, 12) });
  console.log(`Created admin account ${email}`);
}

/** Insert categories/topics that do not exist yet. Never overwrites admin edits. */
export async function seedContent() {
  let added = 0;
  for (const c of CATEGORIES) {
    const r = await Category.updateOne({ slug: c.slug }, { $setOnInsert: structuredClone(c) }, { upsert: true });
    added += r.upsertedCount;
  }
  for (const t of SEED_TOPICS) {
    const { keywords, ...rest } = structuredClone(t);
    const r = await Topic.updateOne(
      { slug: t.slug },
      // New search keywords are merged into existing topics; every other field keeps admin edits.
      { $setOnInsert: rest, $addToSet: { keywords: { $each: keywords || [] } } },
      { upsert: true },
    );
    added += r.upsertedCount;
  }
  return added;
}

export async function seedIfEmpty() {
  await ensureAdmin();
  if ((await Topic.estimatedDocumentCount()) === 0) {
    const n = await seedContent();
    console.log(`Seeded ${n} categories and topics`);
  }
}

// CLI: `npm run seed` (add missing) or `npm run seed:reset` (wipe topics & categories, then reseed)
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { connectDB, disconnectDB } = await import('./db.js');
  await connectDB();
  if (process.argv.includes('--reset')) {
    await Promise.all([Topic.deleteMany({}), Category.deleteMany({})]);
    console.log('Removed existing topics and categories');
  }
  await ensureAdmin();
  console.log(`Added ${await seedContent()} items`);
  await disconnectDB();
}
