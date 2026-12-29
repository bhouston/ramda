import _curry2 from './internal/_curry2.js';
import _dispatchable from './internal/_dispatchable.js';
import _xfindIndex from './internal/_xfindIndex.js';


/**
 * Returns the index of the first element of the list which matches the
 * predicate, or `-1` if no element matches.
 *
 * Acts as a transducer if a transformer is given in list position.
 *
 * @func
 * @memberOf R
 * @since v0.1.1
 * @category List
 * @sig (a -> Boolean) -> [a] -> Number
 * @param {Function} fn The predicate function used to determine if the element is the
 * desired one.
 * @param {Array} list The array to consider.
 * @return {Number} The index of the element found, or `-1`.
 * @see R.transduce, R.indexOf
 * @example
 *
 *      const xs = [{a: 1}, {a: 2}, {a: 3}];
 *      R.findIndex(R.propEq(2, 'a'))(xs); //=> 1
 *      R.findIndex(R.propEq(4, 'a'))(xs); //=> -1
 */
var findIndex = _curry2(_dispatchable([], _xfindIndex, findIndexValue));

/**
 * @param {(a: int) => boolean} fn
 * @pure fn
 * @param {readonly int[]} list
 * @returns {int}
 * @ensures -1 <= result && result < list.length
 * @ensures implies(result >= 0, fn(list[result]))
 * @ensures (result === -1) === forall(0, list.length, (i) => !fn(list[i]))
 * @ensures implies(result >= 0, forall(0, result, (i) => !fn(list[i])))
 */
function findIndexValue(fn, list) {
  var idx = 0;
  var len = list.length;
  /** @invariant 0 <= idx && idx <= list.length
   * @invariant forall(0, idx, (i) => !fn(list[i])) */
  while (idx < len) {
    if (fn(list[idx])) {
      return idx;
    }
    idx += 1;
  }
  return -1;
}

export default findIndex;
