// Lightweight multilingual (English / Roman Urdu / Urdu) keyword matcher.
// It never generates legal text: it only ranks topics that already exist in the
// verified knowledge base, so answers are always grounded in reviewed content.

const STOPWORDS = new Set(
  `a an the is are was were be been am i me my mine you your we our they them he she his her it its of to in on at for by
  with from as or and but if then so do does did can could should would will shall may might must not no yes this that
  these those there here what which who whom whose when where why how about into over under again some any all just
  someone somebody something anyone have has had get got
  kya ki ka ke ko se ne hai hain tha thi the mein main mai me mera meri mere hum ap aap apna apni apne aur ya bhi to
  koi kuch yeh ye woh wo is us un in par pe liye kar karna karta karti karte sakta sakti sakte hota hoti hote ho raha
  rahi rahe gaya gayi gaye kaise kab kyun kahan jab agar lekin magar sath saath bhai behn sahib
  کیا کی کا کے کو سے نے ہے ہیں تھا تھی میں میرا میری میرے ہم آپ اپنا اپنی اپنے اور یا بھی تو کوئی کچھ یہ وہ اس ان پر لیے کر سکتا سکتی سکتے`
    .split(/\s+/)
    .filter(Boolean),
);

export function normalize(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, '') // Urdu diacritics
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(text = '') {
  return normalize(text)
    .split(' ')
    .filter((t) => t && t.length > 1 && !STOPWORDS.has(t));
}

/**
 * Fold common Roman Urdu spelling variations so that e.g. "gaari"/"gari",
 * "qanoon"/"kanoon", "wirasat"/"virasat", "jaedad"/"jaidad" compare as equal.
 * Only used for comparison — never shown to users.
 */
export function fold(token) {
  if (!/[a-z]/.test(token)) return token; // Urdu script: leave as is
  return token
    .replace(/(.)\1+/g, '$1')
    .replace(/q/g, 'k')
    .replace(/v/g, 'w')
    .replace(/ph/g, 'f')
    .replace(/ae/g, 'ai')
    .replace(/iy/g, 'i')
    .replace(/([kgtdcjpbs])h/g, '$1')
    .replace(/(.)\1+/g, '$1');
}

/** Levenshtein distance with an early exit once it exceeds `max`. */
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

export function tokenMatches(q, k) {
  if (q === k) return true;
  const fq = fold(q);
  const fk = fold(k);
  if (fq === fk) return true;
  // Length checks use the original words so folding never makes a word "too short" to match.
  if (Math.min(q.length, k.length) < 4) return false;
  const min = Math.min(fq.length, fk.length);
  if (fq.startsWith(fk) || fk.startsWith(fq)) return true;
  // Tolerate small typos in longer words ("harasment", "giraftri", "tasvir").
  if (min >= 5) return editDistance(fq, fk, min >= 8 ? 2 : 1) <= (min >= 8 ? 2 : 1);
  return false;
}

const foldPhrase = (s) => normalize(s).split(' ').map(fold).join(' ');

/**
 * Score a topic against a query.
 * Keywords (phrases first) weigh most, then titles, then summaries.
 */
export function scoreTopic(topic, query) {
  const normQuery = ` ${foldPhrase(query)} `;
  const qTokens = tokenize(query);
  if (!qTokens.length) return 0;

  let score = 0;
  const matched = new Set();

  for (const kw of topic.keywords || []) {
    const nk = normalize(kw);
    if (!nk) continue;
    if (nk.includes(' ')) {
      if (normQuery.includes(` ${foldPhrase(nk)} `)) {
        score += 4;
        nk.split(' ').forEach((t) => matched.add(t));
      }
    } else {
      for (const q of qTokens) {
        if (!matched.has(`kw:${q}`) && tokenMatches(q, nk)) {
          score += 2;
          matched.add(`kw:${q}`);
        }
      }
    }
  }

  const textFields = (block) => ({
    title: tokenize(block?.title || ''),
    summary: tokenize(block?.summary || ''),
  });

  for (const lang of ['en', 'roman', 'ur']) {
    const f = textFields(topic.i18n?.[lang]);
    for (const q of qTokens) {
      if (!matched.has(`t:${q}`) && f.title.some((t) => tokenMatches(q, t))) {
        score += 1.5;
        matched.add(`t:${q}`);
      }
      if (!matched.has(`s:${q}`) && f.summary.some((t) => tokenMatches(q, t))) {
        score += 0.5;
        matched.add(`s:${q}`);
      }
    }
  }

  return score;
}

export function rankTopics(topics, query, { limit = 10, minScore = 1 } = {}) {
  return topics
    .map((topic) => ({ topic, score: scoreTopic(topic, query) }))
    .filter((r) => r.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

const EMERGENCY_TERMS = [
  'danger', 'emergency', 'kill', 'killing', 'attack', 'attacked', 'beating', 'beaten', 'kidnap', 'kidnapped', 'abducted',
  'suicide', 'rape', 'bleeding', 'khatra', 'khatre', 'maar', 'maara', 'marna', 'qatl', 'aghwa', 'zakhmi', 'tashaddud',
  'خطرہ', 'قتل', 'اغوا', 'زخمی', 'تشدد', 'مار',
];

export function looksLikeEmergency(text) {
  const tokens = tokenize(text);
  return tokens.some((t) => EMERGENCY_TERMS.includes(t));
}
