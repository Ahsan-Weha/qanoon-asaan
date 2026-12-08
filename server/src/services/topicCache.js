import { Topic } from '../models/index.js';

// Public visibility rule: published AND not draft AND has at least one official reference.
export const PUBLIC_FILTER = {
  published: true,
  status: { $in: ['verified', 'needs_verification'] },
  'references.0': { $exists: true },
};

let cache = { at: 0, topics: [] };
const TTL_MS = 60 * 1000;

export async function getPublicTopics() {
  if (Date.now() - cache.at < TTL_MS && cache.topics.length) return cache.topics;
  const topics = await Topic.find(PUBLIC_FILTER).sort({ order: 1, updatedAt: -1 }).lean();
  cache = { at: Date.now(), topics };
  return topics;
}

export function invalidateTopicCache() {
  cache = { at: 0, topics: [] };
}
