/*
 * ReviewLens engine — deterministic, dependency-free review analysis.
 * Runs identically in the browser and in Node (for tests).
 * NO network, NO AI required for the core: everything below is pure functions.
 *
 * Exports a single namespace `ReviewEngine`. Also attached to window in browsers.
 */

// ---------------------------------------------------------------------------
// Lexicons
// ---------------------------------------------------------------------------
const POSITIVE = [
  'love', 'loved', 'loves', 'great', 'excellent', 'perfect', 'amazing', 'awesome',
  'good', 'best', 'happy', 'recommend', 'recommended', 'wonderful', 'fantastic',
  'comfortable', 'easy', 'fast', 'reliable', 'beautiful', 'worth', 'satisfied',
  'pleased', 'durable', 'sturdy', 'gorgeous', 'flawless', 'superb', 'impressed',
  'impressive', 'solid', 'smooth', 'delighted', 'exceeded', 'favorite', 'nice',
  'lovely', 'pleasant', 'quality', 'sleek', 'premium', 'incredible'
];
const NEGATIVE = [
  'hate', 'hated', 'terrible', 'awful', 'bad', 'worst', 'broke', 'broken',
  'cheap', 'cheaply', 'disappointed', 'disappointing', 'disappointment', 'poor',
  'slow', 'defective', 'defect', 'flimsy', 'useless', 'waste', 'wasted', 'refund',
  'damaged', 'damage', 'missing', 'wrong', 'delay', 'delayed', 'late', 'rude',
  'unhelpful', 'expensive', 'overpriced', 'faulty', 'fault', 'scam', 'horrible',
  'frustrating', 'frustrated', 'annoying', 'uncomfortable', 'difficult', 'leak',
  'leaks', 'leaking', 'stopped', 'fell', 'crap', 'junk', 'garbage', 'regret',
  'returned', 'returning', 'misleading', 'pointless', 'unreliable', 'malfunction'
];
const NEGATORS = ['not', 'no', 'never', 'cant', "can't", 'cannot', 'dont', "don't",
  'didnt', "didn't", 'wasnt', "wasn't", 'isnt', "isn't", 'wouldnt', "wouldn't",
  'hardly', 'barely', 'without'];

// Aspect taxonomy for e-commerce. Each aspect = list of keyword stems.
const ASPECTS = {
  shipping:    { label: 'Shipping & Delivery', kw: ['ship', 'shipping', 'shipped', 'delivery', 'deliver', 'delivered', 'arrive', 'arrived', 'tracking', 'courier', 'dispatch', 'postage', 'freight', 'transit'] },
  packaging:   { label: 'Packaging',           kw: ['packag', 'package', 'packaging', 'box', 'boxed', 'wrapped', 'wrapping', 'sealed', 'bubble wrap', 'crushed', 'dented'] },
  quality:     { label: 'Build Quality',       kw: ['quality', 'build', 'material', 'flimsy', 'sturdy', 'durable', 'durability', 'broke', 'broken', 'fell apart', 'defect', 'defective', 'faulty', 'well made', 'craftsmanship', 'plastic', 'cheaply made', 'fragile'] },
  price:       { label: 'Price & Value',       kw: ['price', 'priced', 'expensive', 'cheap', 'value', 'worth', 'overpriced', 'money', 'cost', 'affordable', 'pricey', 'rip off', 'rip-off'] },
  size:        { label: 'Size & Fit',          kw: ['size', 'sizing', 'fit', 'fits', 'small', 'large', 'tight', 'loose', 'big', 'tiny', 'true to size', 'runs small', 'runs large', 'too short', 'too long'] },
  service:     { label: 'Customer Service',     kw: ['customer service', 'support', 'seller', 'response', 'responded', 'replied', 'contact', 'helpful', 'rude', 'warranty', 'unhelpful', 'representative', 'help desk'] },
  usability:   { label: 'Ease of Use',         kw: ['easy to use', 'difficult', 'complicated', 'intuitive', 'instructions', 'setup', 'set up', 'install', 'confusing', 'user friendly', 'user-friendly', 'manual', 'assemble', 'assembly'] },
  performance: { label: 'Performance',         kw: ['battery', 'charge', 'charging', 'speed', 'lag', 'laggy', 'performance', 'powerful', 'stopped working', 'reliable', 'unreliable', 'overheat', 'overheating', 'crash', 'crashes', 'bluetooth', 'pairing', 'connect', 'sync', 'dropout', 'signal', 'wifi', 'wi-fi'] },
  accuracy:    { label: 'As Described',         kw: ['as described', 'not as described', 'accurate', 'misleading', 'picture', 'photo', 'expected', 'different from', 'advertised', 'looks like', 'nothing like', 'false'] },
  returns:     { label: 'Returns & Refunds',   kw: ['return', 'returned', 'refund', 'refunded', 'exchange', 'money back', 'sent back', 'return policy', 'restocking'] }
};

// Feature-request trigger patterns. The captured tail becomes the request text.
const REQUEST_PATTERNS = [
  /\bi\s+wish\s+(?:it|they|this|there)?\s*(.{4,90})/i,
  /\bwish\s+(?:it|they|this)\s+(.{4,90})/i,
  /\bwould\s+(?:be\s+)?(?:nice|great|love|better|prefer)\s+(?:it\s+)?if\s+(.{4,90})/i,
  /\bwould\s+love\s+(?:to\s+see|a|an|if)\s+(.{4,90})/i,
  /\bshould\s+(?:have|come\s+with|include|be|offer)\s+(.{4,90})/i,
  /\bneeds?\s+(?:a|an|to|more)\s+(.{4,90})/i,
  /\bplease\s+(?:add|include|make|offer)\s+(.{4,90})/i,
  /\bif\s+only\s+(?:it|they)?\s*(.{4,90})/i,
  /\blacks?\s+(.{4,80})/i,
  /\bmissing\s+(?:a|an|the)?\s*(.{4,80})/i,
  /\bhope\s+(?:they|it|to\s+see)\s+(.{4,90})/i,
  /\bcould\s+use\s+(?:a|an|some|more)\s+(.{4,80})/i
];

const STOPWORDS = new Set(('a an the and or but if of to in on for with at by from is are was were be been being it its this that these those i you he she they we my your our their me him her them us as so very really just too also not no will would can could should have has had do does did get got one will'.split(' ')));

// ---------------------------------------------------------------------------
// Parsing
// ---------------------------------------------------------------------------

// Minimal RFC-4180-ish CSV parser (handles quotes, escaped quotes, commas, CRLF).
function parseCSVRows(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else {
      if (c === '"') inQuotes = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
      else if (c === '\r') { /* skip, handled by \n */ }
      else field += c;
    }
  }
  if (field.length > 0 || row.length > 0) { row.push(field); rows.push(row); }
  return rows.filter(r => r.length && !(r.length === 1 && r[0].trim() === ''));
}

function looksLikeHeader(cells) {
  const joined = cells.join(' ').toLowerCase();
  return /\b(rating|stars?|score|review|comment|text|body|title|date|content|feedback)\b/.test(joined);
}

function toRating(v) {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s) return null;
  // "★★★★★"
  const stars = (s.match(/★/g) || []).length;
  if (stars) return Math.min(5, stars);
  // fraction form: "5/5", "5/10", "8/10" -> scale to 5
  let m = s.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (m) {
    const num = parseFloat(m[1]), den = parseFloat(m[2]);
    if (den > 0) return Math.max(0, Math.min(5, +(num / den * 5).toFixed(2)));
  }
  // plain number (signed, so "-1" is rejected rather than read as 1)
  m = s.match(/(-?\d+(?:\.\d+)?)/);
  if (!m) return null;
  let n = parseFloat(m[1]);
  if (!Number.isFinite(n) || n < 0) return null;
  if (n > 5 && n <= 10) n = n / 2;          // 10-point scale
  else if (n > 10 && n <= 100) n = n / 20;  // 100-point scale
  else if (n > 100) return null;            // unrelated large number (id/year)
  return Math.max(0, Math.min(5, +n.toFixed(2)));
}

function toISODate(v) {
  if (!v) return null;
  const s = String(v).trim();
  if (!s) return null;
  let y, mo, d;
  let m = s.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);   // ISO-ish
  if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else {
    m = s.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);      // M/D/YYYY
    if (m) { y = +m[3]; mo = +m[1]; d = +m[2]; } else return null;
  }
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;   // reject impossible dates
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// Accepts CSV text, or plain text (one review per line / blank-line separated).
// opts.format: 'auto' | 'csv' | 'lines'
function parseReviews(input, opts = {}) {
  // normalize CRLF and bare-CR (old Mac) line endings, strip BOM
  const text = String(input || '').replace(/^﻿/, '').replace(/\r\n?/g, '\n').trim();
  if (!text) return [];
  const format = opts.format || 'auto';
  const hasCommas = /,/.test(text.split('\n')[0] || '');
  const multiLine = text.includes('\n');

  if (format === 'csv' || (format === 'auto' && hasCommas && multiLine)) {
    const rows = parseCSVRows(text);
    if (rows.length) {
      let start = 0, cols = { rating: -1, text: -1, date: -1, title: -1 };
      if (looksLikeHeader(rows[0])) {
        rows[0].forEach((h, idx) => {
          const k = h.trim().toLowerCase();
          if (cols.rating < 0 && /\b(rating|stars?|score)\b/.test(k)) cols.rating = idx;
          if (cols.text < 0 && /\b(review|comment|text|body|content|feedback)\b/.test(k)) cols.text = idx;
          if (cols.date < 0 && /\b(date|time|created|posted)\b/.test(k)) cols.date = idx;
          if (cols.title < 0 && /\b(title|headline|summary)\b/.test(k)) cols.title = idx;
        });
        start = 1;
      }
      // Fallback column guesses if no header matched.
      if (cols.text < 0) {
        // pick the column with the longest average content
        const widths = {};
        for (let r = start; r < rows.length; r++) rows[r].forEach((c, idx) => { widths[idx] = (widths[idx] || 0) + (c ? c.length : 0); });
        cols.text = Object.keys(widths).sort((a, b) => widths[b] - widths[a])[0] | 0;
      }
      if (cols.rating < 0) {
        for (let idx = 0; idx < (rows[start] || []).length; idx++) {
          if (idx === cols.text) continue;
          if (toRating(rows[start] && rows[start][idx]) != null) { cols.rating = idx; break; }
        }
      }
      const out = [];
      for (let r = start; r < rows.length; r++) {
        const cells = rows[r];
        const body = [cols.title >= 0 ? cells[cols.title] : '', cols.text >= 0 ? cells[cols.text] : '']
          .filter(Boolean).join('. ').trim();
        if (!body && cols.rating < 0) continue;
        out.push({
          id: out.length + 1,
          rating: cols.rating >= 0 ? toRating(cells[cols.rating]) : null,
          text: body,
          date: cols.date >= 0 ? toISODate(cells[cols.date]) : null
        });
      }
      if (out.length) return out;
    }
  }

  // Plain text: one review per non-empty line.
  return text.split(/\n+/).map(l => l.trim()).filter(Boolean).map((l, i) => ({
    id: i + 1, rating: null, text: l, date: null
  }));
}

// ---------------------------------------------------------------------------
// Sentiment
// ---------------------------------------------------------------------------
function tokenize(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean);
}

// Pure text-based sentiment with simple negation handling.
function scoreSentimentText(text) {
  const toks = tokenize(text);
  let score = 0, hits = 0;
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    let val = 0;
    if (POSITIVE.includes(t)) val = 1;
    else if (NEGATIVE.includes(t)) val = -1;
    if (val !== 0) {
      const a = toks[i - 1], b = toks[i - 2];
      const negA = NEGATORS.includes(a);
      const negB = NEGATORS.includes(b) && a !== 'only' && a !== 'just'; // "not only great" is not negation
      if (negA || negB) val = -val;
      score += val; hits++;
    }
  }
  return { score, hits };
}

// Combined sentiment: rating dominates when present, text fills the gap.
function reviewSentiment(review) {
  if (Number.isFinite(review.rating)) {
    if (review.rating >= 4) return 'pos';
    if (review.rating <= 2) return 'neg';
    // 3-star: tie-break with text
    const t = scoreSentimentText(review.text);
    return t.score > 0 ? 'pos' : t.score < 0 ? 'neg' : 'neu';
  }
  const t = scoreSentimentText(review.text);
  return t.score > 0 ? 'pos' : t.score < 0 ? 'neg' : 'neu';
}

function isNegative(review) { return reviewSentiment(review) === 'neg'; }

// ---------------------------------------------------------------------------
// Aggregations
// ---------------------------------------------------------------------------
function ratingStats(reviews) {
  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0, withRating = 0;
  for (const r of reviews) {
    if (!Number.isFinite(r.rating)) continue;
    const bucket = Math.max(1, Math.min(5, Math.round(r.rating)));
    dist[bucket]++; sum += r.rating; withRating++;
  }
  return {
    count: reviews.length,
    withRating,
    avg: withRating ? +(sum / withRating).toFixed(2) : null,
    distribution: dist,
    pctPositive: withRating ? +((dist[4] + dist[5]) / withRating * 100).toFixed(1) : null,
    pctNegative: withRating ? +((dist[1] + dist[2]) / withRating * 100).toFixed(1) : null
  };
}

function sentimentBreakdown(reviews) {
  let pos = 0, neg = 0, neu = 0;
  for (const r of reviews) {
    const s = reviewSentiment(r);
    if (s === 'pos') pos++; else if (s === 'neg') neg++; else neu++;
  }
  const n = reviews.length || 1;
  return {
    pos, neg, neu,
    posPct: +(pos / n * 100).toFixed(1),
    negPct: +(neg / n * 100).toFixed(1),
    neuPct: +(neu / n * 100).toFixed(1)
  };
}

function aspectMatches(text, aspect) {
  // single-word keywords match whole words only (so "fit" won't match "benefits");
  // multi-word / hyphenated phrases fall back to substring.
  const low = String(text || '').toLowerCase();
  const words = new Set(low.replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean));
  return ASPECTS[aspect].kw.some(k => (k.includes(' ') ? low.includes(k) : words.has(k)));
}

function aspectAnalysis(reviews) {
  const out = {};
  for (const key of Object.keys(ASPECTS)) {
    out[key] = { key, label: ASPECTS[key].label, mentions: 0, pos: 0, neg: 0, neu: 0, examples: [] };
  }
  for (const r of reviews) {
    const sent = reviewSentiment(r);
    for (const key of Object.keys(ASPECTS)) {
      if (aspectMatches(r.text, key)) {
        const a = out[key];
        a.mentions++;
        if (sent === 'pos') a.pos++; else if (sent === 'neg') a.neg++; else a.neu++;
        if (sent === 'neg' && a.examples.length < 5 && r.text) a.examples.push(r.text.slice(0, 200));
      }
    }
  }
  for (const key of Object.keys(out)) {
    const a = out[key];
    a.negRate = a.mentions ? +(a.neg / a.mentions * 100).toFixed(1) : 0;
    // severity = volume of negativity weighted by how negative the aspect is
    a.severity = +(a.neg * (0.5 + a.neg / (a.mentions || 1) / 2)).toFixed(2);
  }
  return out;
}

// The headline: which aspects are most hurting the product (most negative volume).
function topComplaints(reviews, limit = 5) {
  const a = aspectAnalysis(reviews);
  return Object.values(a)
    .filter(x => x.neg > 0)
    .sort((x, y) => y.severity - x.severity || y.neg - x.neg)
    .slice(0, limit);
}

function cleanRequest(s) {
  return s
    .replace(/[.!?].*$/, '')                                   // stop at sentence end
    .replace(/[,;].*$/, '')                                    // stop at clause break
    .replace(/\s+\b(but|though|although|however|yet)\b.*$/i, '') // drop contrast tails
    .replace(/\s+/g, ' ').trim().replace(/[,;:]+$/, '');
}

function topRequests(reviews, limit = 8) {
  const found = [];
  for (const r of reviews) {
    const text = r.text || '';
    for (const re of REQUEST_PATTERNS) {
      const m = text.match(re);
      if (m && m[1]) {
        const req = cleanRequest(m[1]);
        if (req.length >= 4) { found.push({ text: req, source: text.slice(0, 160) }); break; }
      }
    }
  }
  // cluster by normalized first 4 significant words
  const clusters = {};
  for (const f of found) {
    const sig = tokenize(f.text).filter(t => !STOPWORDS.has(t)).slice(0, 4).join(' ');
    const key = sig || f.text.toLowerCase().slice(0, 20);
    if (!clusters[key]) clusters[key] = { phrase: f.text, count: 0, examples: [] };
    clusters[key].count++;
    if (clusters[key].examples.length < 3) clusters[key].examples.push(f.source);
  }
  return Object.values(clusters).sort((a, b) => b.count - a.count).slice(0, limit);
}

function keywordFreq(reviews, limit = 30, opts = {}) {
  const onlyNeg = !!opts.onlyNegative;
  const freq = {};
  for (const r of reviews) {
    if (onlyNeg && reviewSentiment(r) !== 'neg') continue;
    const toks = tokenize(r.text).filter(t => t.length > 2 && !STOPWORDS.has(t) && !/^\d+$/.test(t));
    for (const t of toks) freq[t] = (freq[t] || 0) + 1;
  }
  return Object.entries(freq).map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count).slice(0, limit);
}

function sentimentTrend(reviews) {
  const byMonth = {};
  for (const r of reviews) {
    if (!r.date) continue;
    const month = r.date.slice(0, 7);
    if (!byMonth[month]) byMonth[month] = { month, count: 0, ratingSum: 0, rated: 0, pos: 0, neg: 0 };
    const m = byMonth[month];
    m.count++;
    if (Number.isFinite(r.rating)) { m.ratingSum += r.rating; m.rated++; }
    const s = reviewSentiment(r);
    if (s === 'pos') m.pos++; else if (s === 'neg') m.neg++;
  }
  return Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month)).map(m => ({
    month: m.month,
    count: m.count,
    avgRating: m.rated ? +(m.ratingSum / m.rated).toFixed(2) : null,
    posPct: +(m.pos / m.count * 100).toFixed(1),
    negPct: +(m.neg / m.count * 100).toFixed(1)
  }));
}

// One call to produce the whole dashboard model.
function analyze(input, opts = {}) {
  const reviews = Array.isArray(input) ? input : parseReviews(input, opts);
  const rating = ratingStats(reviews);
  const sentiment = sentimentBreakdown(reviews);
  const complaints = topComplaints(reviews);
  const requests = topRequests(reviews);
  const aspects = aspectAnalysis(reviews);
  const trend = sentimentTrend(reviews);
  const keywords = keywordFreq(reviews, 40);
  const negKeywords = keywordFreq(reviews, 25, { onlyNegative: true });
  const headline = complaints[0] || null;
  return {
    count: reviews.length,
    rating, sentiment, aspects,
    complaints, requests, trend, keywords, negKeywords,
    headline,
    topRequest: requests[0] || null,
    generatedFrom: reviews.length
  };
}

// ---------------------------------------------------------------------------
// Export helpers
// ---------------------------------------------------------------------------
function toJSON(analysis) { return JSON.stringify(analysis, null, 2); }

function toCSV(analysis) {
  const lines = [];
  lines.push('section,label,metric,value');
  lines.push(`overview,reviews,count,${analysis.count}`);
  lines.push(`overview,rating,average,${analysis.rating.avg ?? ''}`);
  lines.push(`overview,sentiment,positive_pct,${analysis.sentiment.posPct}`);
  lines.push(`overview,sentiment,negative_pct,${analysis.sentiment.negPct}`);
  for (const c of analysis.complaints) lines.push(`complaint,${csvSafe(c.label)},negative_mentions,${c.neg}`);
  for (const r of analysis.requests) lines.push(`request,${csvSafe(r.phrase)},count,${r.count}`);
  for (const t of analysis.trend) lines.push(`trend,${t.month},avg_rating,${t.avgRating ?? ''}`);
  return lines.join('\n');
}
function csvSafe(s) { const v = String(s ?? ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }

// ---------------------------------------------------------------------------
const ReviewEngine = {
  parseReviews, parseCSVRows, toRating, toISODate,
  scoreSentimentText, reviewSentiment, isNegative,
  ratingStats, sentimentBreakdown, aspectAnalysis,
  topComplaints, topRequests, keywordFreq, sentimentTrend,
  analyze, toJSON, toCSV,
  ASPECTS, POSITIVE, NEGATIVE
};

export { ReviewEngine };
export default ReviewEngine;
if (typeof window !== 'undefined') window.ReviewEngine = ReviewEngine;
