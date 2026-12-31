/**
 * Determine if the passed argument is an integer.
 *
 * @private
 * @param {*} n
 * @category Type
 * @return {Boolean}
 */
export default Number.isInteger || isInt32;

/**
 * @param {number} n
 * @returns {boolean}
 * @ensures result === (Number.isInteger(n) && -2147483648 <= n && n <= 2147483647)
 */
function isInt32(n) {
  return (n << 0) === n;
}
