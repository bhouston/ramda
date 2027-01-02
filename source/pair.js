import _curry2 from './internal/_curry2.js';


/**
 * Takes two arguments, `fst` and `snd`, and returns `[fst, snd]`.
 *
 * @func
 * @memberOf R
 * @since v0.18.0
 * @category List
 * @sig a -> b -> (a,b)
 * @param {*} fst
 * @param {*} snd
 * @return {Array}
 * @see R.objOf, R.of
 * @example
 *
 *      R.pair('foo', 'bar'); //=> ['foo', 'bar']
 */
var pair = _curry2(pairValue);

/**
 * @param {int} fst
 * @param {int} snd
 * @returns {int[]}
 * @ensures result.length === 2
 * @ensures result[0] === fst && result[1] === snd
 */
function pairValue(fst, snd) {
  return [fst, snd];
}

export default pair;
