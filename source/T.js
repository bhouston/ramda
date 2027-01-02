

/**
 * A function that always returns `true`. Any passed in parameters are ignored.
 *
 * @func
 * @memberOf R
 * @since v0.9.0
 * @category Function
 * @sig * -> Boolean
 * @return {Boolean}
 * @see R.F
 * @example
 *
 *      R.T(); //=> true
 */
/**
 * @returns {boolean}
 * @ensures result
 */
function T() { return true; }
export default T;
