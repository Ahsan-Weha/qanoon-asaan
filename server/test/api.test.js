import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { Admin, Topic } from '../src/models/index.js';
import { SEED_TOPICS, seedContent } from '../src/seed.js';
import { topicSchema } from '../src/services/validation.js';
import { QUIZZES } from '../src/data/quizzes.js';
import { META } from '../src/data/meta.js';

const TEST_DB = 'mongodb://127.0.0.1:27017/qanoon_asaan_test';
let server;
let base;
const ADMIN = { email: 'tester@qanoon.test', password: 'test-password-123' };

before(async () => {
  await mongoose.connect(TEST_DB);
  await mongoose.connection.dropDatabase();
  await seedContent();
  await Admin.create({ email: ADMIN.email, passwordHash: await bcrypt.hash(ADMIN.password, 4) });
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  server?.close();
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

const json = (path, opts = {}) =>
  fetch(base + path, { ...opts, headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) } }).then(async (r) => ({
    status: r.status,
    body: r.status === 204 ? null : await r.json(),
  }));

test('every seed topic passes admin validation and has sources', () => {
  const slugs = new Set();
  for (const t of SEED_TOPICS) {
    const { _id, ...data } = t;
    const r = topicSchema.safeParse(data);
    assert.ok(r.success, `${t.slug}: ${JSON.stringify(r.error?.issues)}`);
    assert.ok(t.references.length > 0, `${t.slug} has no references`);
    for (const lang of ['en', 'roman', 'ur']) assert.ok(t.i18n[lang].title && t.i18n[lang].summary, `${t.slug} missing ${lang}`);
    assert.ok(!slugs.has(t.slug), `duplicate slug ${t.slug}`);
    slugs.add(t.slug);
  }
  for (const t of SEED_TOPICS) for (const r of t.related) assert.ok(slugs.has(r), `${t.slug} -> unknown related ${r}`);
  for (const set of QUIZZES) for (const q of set.questions) assert.ok(slugs.has(q.topic), `quiz ${q.id} -> ${q.topic}`);
  for (const p of META.popularQuestions) assert.ok(slugs.has(p.slug), `popular -> ${p.slug}`);
});

test('public listing, filters and detail', async () => {
  const all = await json('/topics');
  assert.equal(all.status, 200);
  assert.equal(all.body.length, SEED_TOPICS.length);

  const rights = await json('/topics?section=rights');
  assert.ok(rights.body.every((t) => t.sections.includes('rights')));
  assert.ok(rights.body.length >= 8);

  const detail = await json('/topics/arrest-and-detention');
  assert.equal(detail.status, 200);
  assert.ok(detail.body.topic.references.length > 0);
  assert.equal(detail.body.topic.reviewNotes, undefined, 'internal notes must not leak');

  assert.equal((await json('/topics/does-not-exist')).status, 404);
  const cats = await json('/categories');
  assert.equal(cats.body.length, 8);
  assert.ok(cats.body.every((c) => c.count > 0), 'every category has at least one guide');
});

test('search works in English, Roman Urdu and Urdu', async () => {
  const en = await json('/search?q=' + encodeURIComponent('can police check my car'));
  assert.equal(en.body.results[0].slug, 'police-stop-and-vehicle-check');
  const roman = await json('/search?q=' + encodeURIComponent('Kya police meri gaari check kar sakti hai?'));
  assert.equal(roman.body.results[0].slug, 'police-stop-and-vehicle-check');
  const ur = await json('/search?q=' + encodeURIComponent('ایف آئی آر درج نہیں'));
  assert.equal(ur.body.results[0].slug, 'fir-registration');
  const none = await json('/search?q=' + encodeURIComponent('xyzzy quantum'));
  assert.equal(none.body.results.length, 0);
});

test('situation checker is grounded and never invents', async () => {
  const r = await json('/check', { method: 'POST', body: JSON.stringify({ text: "I uploaded someone's picture online without permission. Is it illegal?" }) });
  assert.equal(r.status, 200);
  assert.ok(r.body.matches.length > 0);
  assert.ok(['privacy', 'online-harassment'].includes(r.body.matches[0].slug));
  assert.ok(r.body.matches.every((m) => m.references.length > 0));

  const unknown = await json('/check', { method: 'POST', body: JSON.stringify({ text: 'How do I patent my new cooking recipe abroad?' }) });
  assert.equal(unknown.body.noMatch, true);

  const emergency = await json('/check', { method: 'POST', body: JSON.stringify({ text: 'Someone is threatening to kill me tonight' }) });
  assert.equal(emergency.body.emergency, true);

  const bad = await json('/check', { method: 'POST', body: JSON.stringify({ text: 'hi' }) });
  assert.equal(bad.status, 400);

  const prov = await json('/check', { method: 'POST', body: JSON.stringify({ text: 'shop sold me a faulty phone and refuses refund', province: 'punjab' }) });
  assert.equal(prov.body.matches[0].slug, 'consumer-rights');
  assert.equal(prov.body.matches[0].provincialNote.province, 'punjab');
});

test('admin auth and content rules', async () => {
  assert.equal((await json('/admin/topics')).status, 401);
  assert.equal((await json('/admin/topics', { headers: { Authorization: 'Bearer nope' } })).status, 401);
  const wrong = await json('/auth/login', { method: 'POST', body: JSON.stringify({ email: ADMIN.email, password: 'wrong' }) });
  assert.equal(wrong.status, 401);

  const login = await json('/auth/login', { method: 'POST', body: JSON.stringify(ADMIN) });
  assert.equal(login.status, 200);
  const auth = { Authorization: `Bearer ${login.body.token}` };

  const list = await json('/admin/topics', { headers: auth });
  assert.equal(list.body.length, SEED_TOPICS.length);

  const base = {
    slug: 'test-topic',
    sections: ['laws'],
    category: 'criminal',
    jurisdiction: { level: 'federal', provinces: [] },
    i18n: { en: { title: 'Test' }, roman: {}, ur: {} },
    references: [],
    status: 'needs_verification',
    published: true,
  };
  const noSource = await json('/admin/topics', { method: 'POST', headers: auth, body: JSON.stringify(base) });
  assert.equal(noSource.status, 400, 'cannot publish without a source');

  const provincialNoProvince = await json('/admin/topics', {
    method: 'POST', headers: auth,
    body: JSON.stringify({ ...base, published: false, jurisdiction: { level: 'provincial', provinces: [] } }),
  });
  assert.equal(provincialNoProvince.status, 400, 'provincial law must name provinces');

  const verifiedNoDate = await json('/admin/topics', {
    method: 'POST', headers: auth,
    body: JSON.stringify({ ...base, status: 'verified', references: [{ act: 'Test Act', jurisdiction: 'federal', url: 'https://pakistancode.gov.pk/english/' }] }),
  });
  assert.equal(verifiedNoDate.status, 400, 'verified needs a date and reviewer');

  const created = await json('/admin/topics', {
    method: 'POST', headers: auth,
    body: JSON.stringify({ ...base, references: [{ act: 'Test Act', jurisdiction: 'federal', url: 'https://pakistancode.gov.pk/english/' }] }),
  });
  assert.equal(created.status, 201);

  const reviewed = await json(`/admin/topics/${created.body._id}/review`, { method: 'PATCH', headers: auth, body: JSON.stringify({ status: 'verified' }) });
  assert.equal(reviewed.body.status, 'verified');
  assert.ok(reviewed.body.lastVerified);

  const injected = await json('/admin/topics', { method: 'POST', headers: auth, body: JSON.stringify({ ...base, slug: 'x-y', $where: '1' }) });
  assert.equal(injected.status, 400, 'unknown keys are rejected');

  assert.equal((await json(`/admin/topics/${created.body._id}`, { method: 'DELETE', headers: auth })).status, 204);
  assert.equal(await Topic.countDocuments({ slug: 'test-topic' }), 0);
});

test('checker routes everyday questions to the right guide (3 languages)', async () => {
  const cases = [
    ['Police ne mere bhai ko do din se thane mein band rakha hai, magistrate ke saamne pesh nahi kiya', 'arrest-and-detention'],
    ['پولیس نے میرے بھائی کو دو دن سے تھانے میں رکھا ہوا ہے', 'arrest-and-detention'],
    ['Meri behan ko jaidad mein hissa nahi diya ja raha', 'womens-rights'],
    ['Someone grabbed my plot and built a wall', 'illegal-dispossession'],
    ['Dukandar ne refund dene se inkar kar diya', 'consumer-rights'],
    ['میرے فون پر کوئی دھمکیاں دے رہا ہے', 'criminal-intimidation'],
    ['میرا موبائل چوری ہو گیا', 'theft'],
    ['A 12 year old boy works at a factory', 'childrens-rights'],
    ['My husband gave talaq verbally without any notice', 'nikah-and-divorce'],
    ['Mera cheque bounce ho gaya', 'dishonoured-cheque'],
  ];
  for (const [text, slug] of cases) {
    const r = await json('/check', { method: 'POST', body: JSON.stringify({ text }) });
    assert.equal(r.body.matches[0]?.slug, slug, text);
  }
  const offTopic = await json('/check', { method: 'POST', body: JSON.stringify({ text: 'I want to know the tax rate on imported cars' }) });
  assert.equal(offTopic.body.noMatch, true, 'unrelated questions must not be forced onto a guide');
});

test('illustration upload checks type, size and content', async () => {
  const login = await json('/auth/login', { method: 'POST', body: JSON.stringify(ADMIN) });
  const Authorization = `Bearer ${login.body.token}`;
  // 1x1 transparent PNG
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
  const upload = (buf, type, name) => {
    const form = new FormData();
    form.append('file', new Blob([buf], { type }), name);
    form.append('alt', 'Test image');
    return fetch(`${base}/admin/media`, { method: 'POST', headers: { Authorization }, body: form });
  };
  const ok = await upload(png, 'image/png', 'dot.png');
  assert.equal(ok.status, 201);
  const media = await ok.json();
  const served = await fetch(`${base}/media/${media._id}`);
  assert.equal(served.headers.get('content-type'), 'image/png');

  const fake = await upload(Buffer.from('<svg onload=alert(1)>'), 'image/png', 'evil.png');
  assert.equal(fake.status, 400, 'content must match the declared type');
  const svg = await upload(Buffer.from('<svg/>'), 'image/svg+xml', 'x.svg');
  assert.equal(svg.status, 400, 'SVG uploads are refused');
  const big = await upload(Buffer.concat([png, Buffer.alloc(1024 * 1024)]), 'image/png', 'big.png');
  assert.equal(big.status, 400, 'files over 1 MB are refused');
});

test('checker handles typos, spelling variants and everyday phrasing', async () => {
  const cases = [
    ['mere bhai ko police utha kar le gayi', 'arrest-and-detention'],
    ['police ne griftar kar liya hai zamanat kaise hogi', 'arrest-and-detention'],
    ['thane wale parcha nahi kaat rahe', 'fir-registration'],
    ['Can police check my phone?', 'police-search'],
    ['someone is sending me nudes and harrasing me on instagram', 'online-harassment'],
    ['kisi ne meri video viral kar di', 'privacy'],
    ['virasat mein behen ka hissa', 'womens-rights'],
    ['شوہر مجھے مارتا ہے', 'womens-rights'],
    ['kirayedar ghar khali nahi kar raha', 'illegal-dispossession'],
    ['lottery ka inaam bata kar account se paise kat gaye', 'cheating-and-fraud'],
  ];
  for (const [text, slug] of cases) {
    const r = await json('/check', { method: 'POST', body: JSON.stringify({ text }) });
    assert.equal(r.body.matches[0]?.slug, slug, text);
  }
  const vague = await json('/check', { method: 'POST', body: JSON.stringify({ text: 'meri shadi ke baad kya masla ho sakta hai' }) });
  assert.ok(Array.isArray(vague.body.suggestions));
});
