// Additional ReviewLens edge-case assertions from Codex audit.
// Run: node test_codex.mjs
import { ReviewEngine as E } from './engine.js';

let pass = 0;
let fail = 0;
const fails = [];

function ok(cond, msg) {
  if (cond) pass++;
  else { fail++; fails.push(msg); }
}

function eq(a, b, msg) {
  ok(JSON.stringify(a) === JSON.stringify(b), `${msg} -- got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);
}

const quoted = E.parseReviews('rating,review,date\n5,"Loved, loved it",2026-01-01\n1,"Bad, broke",2026-01-02');
eq(quoted.length, 2, 'csv quoted comma count');
eq(quoted[0].text, 'Loved, loved it', 'csv quoted comma preserved');

const trailing = E.parseReviews('rating,review\n5,great\n');
eq(trailing.length, 1, 'csv trailing newline ignored');

const bom = E.parseReviews('\uFEFFrating,review\n5,great');
eq(bom[0]?.rating, 5, 'csv BOM header rating');

const mixed = E.parseReviews('rating,review\r\n5,great\n1,bad');
eq(mixed.length, 2, 'csv mixed LF/CRLF count');

const crOnly = E.parseReviews('rating,review\r5,great\r1,bad', { format: 'csv' });
eq(crOnly.length, 2, 'csv CR-only rows count');

eq(E.toRating('-1'), null, 'negative ratings rejected');
eq(E.toRating('5/10'), 2.5, '10-point fraction normalized');
eq(E.toRating('\u2605\u2605\u2605'), 3, 'unicode star rating');

eq(E.toISODate('2026-13-40'), null, 'invalid ISO date rejected');

ok(E.scoreSentimentText('Not only great but also durable').score > 0, 'not-only positive sentiment stays positive');

const shippingOnly = E.aspectAnalysis([{ rating: 1, text: 'Shipping was slow.' }]);
eq(shippingOnly.performance.mentions, 0, 'shipping slowness not counted as product performance');

const benefitsOnly = E.aspectAnalysis([{ rating: 5, text: 'The membership benefits are useful.' }]);
eq(benefitsOnly.size.mentions, 0, 'substring fit in benefits not counted as size');

const requests = E.topRequests([{ rating: null, text: 'I wish it had a strap, but the current one works.' }]);
ok(requests[0] && !/\bbut\b/i.test(requests[0].phrase), 'request capture stops before contrast clause');

const invalidStats = E.ratingStats([{ rating: NaN, text: 'bad' }]);
ok(
  invalidStats.withRating === 0 &&
    invalidStats.avg === null &&
    !Object.prototype.hasOwnProperty.call(invalidStats.distribution, 'NaN'),
  'ratingStats ignores NaN ratings'
);

console.log(`\nReviewLens Codex edge tests: ${pass} passed, ${fail} failed (total ${pass + fail})`);
if (fail) {
  console.log('\nFAILURES:');
  fails.forEach(f => console.log('  - ' + f));
  process.exit(1);
}
console.log('ALL GREEN');
