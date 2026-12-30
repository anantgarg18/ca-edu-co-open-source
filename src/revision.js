// Adapted from the original CA Edu Co. V3 revision desk grade and metrics
// computations, December 2026. Account keys, UI, persistence and other
// production integration are intentionally excluded.
import {nextReview} from './index.js';
export function chapterProgress(chapters, assessments = []) {
  if (!Array.isArray(chapters) || !Array.isArray(assessments)) throw new TypeError('Expected arrays');
  for (const c of chapters) if (!c || typeof c.done !== 'boolean') throw new TypeError('Expected boolean done');
  for (const a of assessments) if (!a || typeof a.kind !== 'string' || (a.kind === 'Mock' && (!Number.isFinite(a.score) || a.score < 0 || a.score > 100))) throw new RangeError('Invalid assessment');
  const total = chapters.length, done = chapters.filter(c=>c.done).length;
  const score = assessments.find(a=>a.kind==='Mock')?.score ?? null;
  return {total,done,score,coverage:total ? Math.round(done*100/total) : null};
}
export function reviewCard({step=0, recalled, date}) {
  if (!Number.isSafeInteger(step) || step < 0 || step > 6) throw new RangeError('Invalid step');
  const review = nextReview({date, stage:Math.min(step,5), recalled});
  return {reviewed:date,recalled,step:recalled?Math.min(step+1,6):0,due:review.due};
}
