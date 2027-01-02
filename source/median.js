import _curry1 from './internal/_curry1.js';
import mean from './mean.js';


/**
 * Returns the median of the given list of numbers.
 *
 * @func
 * @memberOf R
 * @since v0.14.0
 * @category Math
 * @sig [Number] -> Number
 * @param {Array} list
 * @return {Number}
 * @see R.mean
 * @example
 *
 *      R.median([2, 9, 7]); //=> 7
 *      R.median([7, 2, 10, 9]); //=> 8
 *      R.median([]); //=> NaN
 */
var median = _curry1(function median(list) {
  var len = list.length;
  if (len === 0) {
    return NaN;
  }
  var width = medianWidth(len);
  var idx = (len - width) / 2;
  return mean(Array.prototype.slice.call(list, 0).sort(function(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }).slice(idx, idx + width));
});

/**
 * @param {int} len
 * @returns {int}
 * @requires len > 0
 * @ensures 1 <= result && result <= 2
 * @ensures (result === 2) === (len % 2 === 0)
 */
function medianWidth(len) {
  return 2 - len % 2;
}

export default median;
