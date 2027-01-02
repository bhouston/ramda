import _curry2 from './internal/_curry2.js';


/**
 * Returns `true` if the first argument is greater than the second; `false`
 * otherwise.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Relation
 * @sig Ord a => a -> a -> Boolean
 * @param {*} a
 * @param {*} b
 * @return {Boolean}
 * @see R.lt
 * @example
 *
 *      R.gt(2, 1); //=> true
 *      R.gt(2, 2); //=> false
 *      R.gt(2, 3); //=> false
 *      R.gt('a', 'z'); //=> false
 *      R.gt('z', 'a'); //=> true
 */
var gt = _curry2(gtValue);

/**
 * @param {number} a
 * @param {number} b
 * @returns {boolean}
 * @ensures result === (b < a)
 * @ensures implies(Number.isNaN(a) || Number.isNaN(b), !result)
 */
function gtValue(a, b) {
  return a > b;
}

export default gt;
