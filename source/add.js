import _curry2 from './internal/_curry2.js';


/**
 * Adds two values.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Math
 * @sig Number -> Number -> Number
 * @param {Number} a
 * @param {Number} b
 * @return {Number}
 * @see R.subtract
 * @example
 *
 *      R.add(2, 3);       //=>  5
 *      R.add(7)(10);      //=> 17
 */
var add = _curry2(addValue);

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @ensures Object.is(result, a + b)
 * @ensures implies(b === 0 && !Number.isNaN(a), result === a)
 */
function addValue(a, b) {
  return Number(a) + Number(b);
}

export default add;
