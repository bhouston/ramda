import slice from '../slice.js';

export default function dropLastWhile(pred, xs) {
  var idx = dropLastWhileBoundary(pred, xs);
  return slice(0, idx + 1, xs);
}

/**
 * @param {(n: int) => boolean} pred
 * @pure pred
 * @param {readonly int[]} xs
 * @returns {int}
 * @ensures -1 <= result && result < xs.length
 * @ensures forall(result + 1, xs.length, (i) => pred(xs[i]))
 * @ensures implies(result >= 0, !pred(xs[result]))
 */
function dropLastWhileBoundary(pred, xs) {
  var idx = xs.length - 1;
  /** @invariant -1 <= idx && idx < xs.length
   * @invariant forall(idx + 1, xs.length, (i) => pred(xs[i])) */
  while (idx >= 0 && pred(xs[idx])) {
    idx -= 1;
  }
  return idx;
}
