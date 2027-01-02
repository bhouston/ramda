import _curry1 from './internal/_curry1.js';


/**
 * Negates its argument.
 *
 * @func
 * @memberOf R
 * @since v0.9.0
 * @category Math
 * @sig Number -> Number
 * @param {Number} n
 * @return {Number}
 * @example
 *
 *      R.negate(42); //=> -42
 */
var negate = _curry1(negateValue);

/**
 * @param {number} n
 * @returns {number}
 * @ensures Object.is(-result, n)
 */
function negateValue(n) {
  return -n;
}

export default negate;
