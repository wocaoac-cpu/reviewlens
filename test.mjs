// ReviewLens engine test suite — deterministic assertions on hand-computed data.
// Run: node test.mjs   (exit 0 = all green)
import { ReviewEngine as E } from './engine.js';

let pass = 0, fail = 0;
const fails = [];
function ok(cond, msg) { if (cond) pass++; else { fail++; fails.push(msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), `${msg} — got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); }
function near(a, b, msg, tol = 0.01) { ok(Math.abs(a - b) <= tol, `${msg} — got ${a}, want ~${b}`); }

// ----- sample data: ratings & expectations are hand-computed -----
const CSV = `rating,review,date
5,"Absolutely love this, works great and arrived fast",2026-01-05
1,"Terrible. The package arrived damaged and shipping was so slow",2026-01-12
2,"Cheap flimsy material, broke after a week. I wish it was more durable",2026-02-03
5,"Great quality and comfortable. Would buy again",2026-02-15
1,"Shipping took forever and the box was crushed. Never again",2026-03-01
4,"Good value for the price. Easy to use",2026-03-10
2,"Delivery was late again, very disappointing. Customer service was rude",2026-03-22
3,"It's okay. I wish it came with a carrying case",2026-04-02
5,"Perfect! Exactly as described, fast delivery",2026-04-18
1,"Broke immediately, poor build quality, waste of money",2026-05-01`;

// ===== parsing =====
const reviews = E.parseReviews(CSV);
eq(reviews.length, 10, 'parse CSV count');
eq(reviews[0].rating, 5, 'parse first rating');
eq(reviews[1].rating, 1, 'parse second rating');
eq(reviews[0].date, '2026-01-05', 'parse first date');
ok(reviews[0].text.includes('love this'), 'parse first text');
ok(reviews.every(r => r.text && r.text.length > 0), 'every review has text');

// CSV without header (column auto-detect)
const noHdr = E.parseReviews('5,great product here\n1,awful thing broke');
eq(noHdr.length, 2, 'no-header count');
eq(noHdr[0].rating, 5, 'no-header rating col detect');
ok(noHdr[0].text.includes('great product'), 'no-header text col detect');

// plain text lines
const lines = E.parseReviews('good one\nbad one\n\nokay one');
eq(lines.length, 3, 'plain text line count');
eq(lines[0].rating, null, 'plain text no rating');

// empty
eq(E.parseReviews('').length, 0, 'empty input');
eq(E.parseReviews('   ').length, 0, 'whitespace input');

// ===== toRating =====
eq(E.toRating('5'), 5, 'toRating 5');
eq(E.toRating('5/5'), 5, 'toRating 5/5');
eq(E.toRating('5 stars'), 5, 'toRating 5 stars');
eq(E.toRating('★★★★'), 4, 'toRating stars glyph');
eq(E.toRating('8'), 4, 'toRating 10-scale');
eq(E.toRating('90'), 4.5, 'toRating 100-scale');
eq(E.toRating('4.5'), 4.5, 'toRating decimal');
eq(E.toRating(''), null, 'toRating empty');
eq(E.toRating('abc'), null, 'toRating non-numeric');

// ===== toISODate =====
eq(E.toISODate('2026-01-05'), '2026-01-05', 'ISO passthrough');
eq(E.toISODate('1/5/2026'), '2026-01-05', 'M/D/YYYY');
eq(E.toISODate('01/05/2026'), '2026-01-05', 'MM/DD/YYYY');
eq(E.toISODate(''), null, 'date empty');

// ===== sentiment text =====
ok(E.scoreSentimentText('I love this product').score > 0, 'sentiment positive');
ok(E.scoreSentimentText('not good at all').score < 0, 'sentiment negation flips');
ok(E.scoreSentimentText('terrible quality and broke').score < 0, 'sentiment negative');
eq(E.scoreSentimentText('').score, 0, 'sentiment empty zero');
ok(E.scoreSentimentText('the item is okay').score === 0, 'sentiment neutral zero');

// ===== reviewSentiment (rating-aware) =====
eq(E.reviewSentiment({ rating: 5, text: '' }), 'pos', 'rating5 pos');
eq(E.reviewSentiment({ rating: 1, text: '' }), 'neg', 'rating1 neg');
eq(E.reviewSentiment({ rating: 3, text: 'I love it' }), 'pos', 'rating3+pos text');
eq(E.reviewSentiment({ rating: 3, text: 'meh' }), 'neu', 'rating3 neutral');
eq(E.reviewSentiment({ rating: null, text: 'terrible' }), 'neg', 'no rating neg text');

// ===== ratingStats =====
const rs = E.ratingStats(reviews);
near(rs.avg, 2.9, 'avg rating');
eq(rs.distribution, { 1: 3, 2: 2, 3: 1, 4: 1, 5: 3 }, 'rating distribution');
eq(rs.withRating, 10, 'withRating count');
near(rs.pctPositive, 40, 'pctPositive');
near(rs.pctNegative, 50, 'pctNegative');

// ===== sentimentBreakdown =====
const sb = E.sentimentBreakdown(reviews);
eq(sb.pos + sb.neg + sb.neu, 10, 'sentiment sums to count');
eq(sb.pos, 4, 'positive count');
eq(sb.neg, 5, 'negative count');
eq(sb.neu, 1, 'neutral count');

// ===== aspectAnalysis =====
const asp = E.aspectAnalysis(reviews);
eq(asp.shipping.mentions, 5, 'shipping mentions');
eq(asp.shipping.neg, 3, 'shipping negative');
eq(asp.quality.neg, 2, 'quality negative');
eq(asp.packaging.neg, 2, 'packaging negative');
ok(asp.shipping.examples.length > 0, 'shipping has negative examples');
ok(asp.shipping.examples.length <= 5, 'examples capped at 5');

// ===== topComplaints =====
const tc = E.topComplaints(reviews);
eq(tc[0].key, 'shipping', 'top complaint is shipping');
eq(tc[0].neg, 3, 'top complaint neg count');
ok(tc.every((c, i) => i === 0 || tc[i - 1].severity >= c.severity), 'complaints sorted by severity');
ok(tc.find(c => c.key === 'packaging').severity > tc.find(c => c.key === 'quality').severity, 'packaging severity > quality');

// ===== topRequests =====
const tr = E.topRequests(reviews);
ok(tr.length >= 2, 'found >=2 requests');
ok(tr.some(r => /durable/i.test(r.phrase)), 'request: durable captured');
ok(tr.some(r => /case/i.test(r.phrase)), 'request: case captured');
ok(tr.every(r => r.count >= 1), 'requests have counts');

// ===== sentimentTrend =====
const trend = E.sentimentTrend(reviews);
eq(trend.length, 5, 'trend month count');
eq(trend[0].month, '2026-01', 'trend first month');
near(trend[0].avgRating, 3.0, 'trend jan avg');
eq(trend[4].month, '2026-05', 'trend last month');
near(trend[2].avgRating, 2.33, 'trend mar avg');
ok(trend.every((t, i) => i === 0 || trend[i - 1].month <= t.month), 'trend sorted by month');

// ===== keywordFreq =====
const kw = E.keywordFreq(reviews, 10);
ok(kw.length > 0 && kw.length <= 10, 'keyword freq limited');
ok(kw.every(k => k.count >= 1), 'keyword counts positive');
const negKw = E.keywordFreq(reviews, 10, { onlyNegative: true });
ok(negKw.length > 0, 'negative-only keywords');

// ===== analyze (full model) =====
const a = E.analyze(CSV);
eq(a.count, 10, 'analyze count');
eq(a.headline.key, 'shipping', 'analyze headline = shipping');
ok(a.topRequest && a.topRequest.phrase, 'analyze topRequest set');
ok(a.rating.avg === rs.avg, 'analyze rating matches');
ok(Array.isArray(a.complaints) && a.complaints.length > 0, 'analyze complaints array');

// ===== exports =====
const csvOut = E.toCSV(a);
ok(csvOut.includes('overview,reviews,count,10'), 'toCSV overview row');
ok(/complaint,.*Shipping/i.test(csvOut), 'toCSV complaint row');
const jsonOut = E.toJSON(a);
ok(JSON.parse(jsonOut).count === 10, 'toJSON parseable');

// ===== robustness (hardening from Codex audit) =====
eq(E.toRating('-1'), null, 'reject negative rating');
eq(E.toRating('2026'), null, 'reject unrelated large number');
near(E.toRating('8/10'), 4, 'fraction 8/10 -> 4');
near(E.toRating('5/10'), 2.5, 'fraction 5/10 -> 2.5');
eq(E.toISODate('2026-13-40'), null, 'reject impossible date');
eq(E.toISODate('2026-02-15'), '2026-02-15', 'valid date kept');
// CR-only line endings
eq(E.parseReviews('good one\rbad one\rokay one').length, 3, 'bare-CR line endings');
// word-boundary aspect matching: "benefits" must NOT match size keyword "fit"
const noFit = E.aspectAnalysis([{ rating: 5, text: 'great benefits and value' }]);
eq(noFit.size.mentions, 0, 'benefits does not match fit');
// NaN ratings from direct array input must not poison aggregates
const nanStats = E.ratingStats([{ rating: NaN, text: 'x' }, { rating: 5, text: 'y' }]);
ok(Number.isFinite(nanStats.avg) && nanStats.avg === 5, 'NaN rating ignored in avg');
ok(!Object.keys(nanStats.distribution).includes('NaN'), 'no NaN bucket in distribution');
const nanTrend = E.sentimentTrend([{ rating: NaN, text: 'x', date: '2026-01-01' }]);
ok(nanTrend[0].avgRating === null, 'NaN rating -> null avg in trend');
// "not only great" should stay positive
ok(E.scoreSentimentText('not only great but also durable').score > 0, '"not only" is not negation');

// ----- report -----
console.log(`\nReviewLens engine tests: ${pass} passed, ${fail} failed (total ${pass + fail})`);
if (fail) { console.log('\nFAILURES:'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
else console.log('ALL GREEN ✓');
