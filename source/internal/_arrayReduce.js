/**
 * @param {(a: int, b: int) => int} reducer
 * @pure reducer
 * @param {int} initial
 * @param {readonly int[]} list
 * @returns {int}
 * @ensures implies(list.length === 0, Object.is(result, initial))
 * @ensures implies(list.length === 1, result === reducer(initial, list[0]))
 */
export default function _arrayReduce(reducer, initial, list) {
  var acc = initial;
  var index = 0;
  var length = list.length;
  /** @invariant 0 <= index && index <= length
   * @invariant index > 0 || Object.is(acc, initial)
   * @invariant index !== 1 || acc === reducer(initial, list[0]) */
  while (index < length) {
    acc = reducer(acc, list[index]);
    index += 1;
  }
  return acc;
}
