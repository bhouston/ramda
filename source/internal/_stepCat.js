import _objectAssign from './_objectAssign.js';
import _identity from './_identity.js';
import _isArrayLike from './_isArrayLike.js';
import _isTransformer from './_isTransformer.js';
import objOf from '../objOf.js';


var _stepCatArray = {
  '@@transducer/init': Array,
  '@@transducer/step': appendValue,
  '@@transducer/result': _identity
};
/**
 * @param {number[]} xs
 * @param {number} x
 * @returns {number[]}
 * @requires xs.length < 4294967295
 * @ensures xs.length === old(xs.length) + 1
 * @ensures Object.is(xs[xs.length - 1], x)
 */
function appendValue(xs, x) {
  xs.push(x);
  return xs;
}

var _stepCatString = {
  '@@transducer/init': String,
  '@@transducer/step': joinTexts,
  '@@transducer/result': _identity
};
/**
 * @param {string} a
 * @param {string} b
 * @returns {string}
 * @ensures result === a + b
 */
function joinTexts(a, b) { return a + b; }

var _stepCatObject = {
  '@@transducer/init': Object,
  '@@transducer/step': function(result, input) {
    return _objectAssign(
      result,
      _isArrayLike(input) ? objOf(input[0], input[1]) : input
    );
  },
  '@@transducer/result': _identity
};

export default function _stepCat(obj) {
  if (_isTransformer(obj)) {
    return obj;
  }
  if (_isArrayLike(obj)) {
    return _stepCatArray;
  }
  if (typeof obj === 'string') {
    return _stepCatString;
  }
  if (typeof obj === 'object') {
    return _stepCatObject;
  }
  throw new Error('Cannot create transformer for ' + obj);
}
