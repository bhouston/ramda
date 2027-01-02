

/**
 * A function that always returns `false`. Any passed in parameters are ignored.
 *
 * @func
 * @memberOf R
 * @since v0.9.0
 * @category Function
 * @sig * -> Boolean
 * @return {Boolean}
 * @see R.T
 * @example
 *
 *      R.F(); //=> false
 */
/**
 * @returns {boolean}
 * @ensures !result
 */
function F() { return false; }
export default F;
