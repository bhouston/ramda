/**
 * @param {(a: int, b: int) => boolean} pred
 * @pure pred
 * @param {int} x
 * @param {readonly int[]} list
 * @returns {boolean}
 * @ensures result === exists(0, list.length, (i) => pred(x, list[i]))
 */
export default function _includesWith(pred, x, list) {
  var idx = 0;
  var len = list.length;

  /** @invariant 0 <= idx && idx <= len
   * @invariant forall(0, idx, (i) => !pred(x, list[i])) */
  while (idx < len) {
    if (pred(x, list[idx])) {
      return true;
    }
    idx += 1;
  }
  return false;
}
