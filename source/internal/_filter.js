/**
 * @param {(a: int) => boolean} fn
 * @pure fn
 * @param {readonly int[]} list
 * @returns {int[]}
 * @ensures result.length <= list.length
 */
export default function _filter(fn, list) {
  var idx = 0;
  var len = list.length;
  var result = [];

  /** @invariant 0 <= idx && idx <= len
   * @invariant result.length <= idx */
  while (idx < len) {
    if (fn(list[idx])) {
      result[result.length] = list[idx];
    }
    idx += 1;
  }
  return result;
}
