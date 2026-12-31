/**
 * Polyfill from <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString>.
 */

/**
 * @param {int} n
 * @returns {string}
 * @requires 0 <= n && n <= 99
 * @ensures implies(n < 10, result.startsWith('0'))
 * @ensures result.length >= 2
 */
function pad(n) { return (n < 10 ? '0' : '') + n; }

var _toISOString = typeof Date.prototype.toISOString === 'function' ?
  function _toISOString(d) {
    return d.toISOString();
  } :
  formatDate;

/**
 * @param {Date} d
 * @returns {string}
 * @requires !Number.isNaN(d.getTime())
 * @ensures result.endsWith('Z')
 */
function formatDate(d) {
  return (
    d.getUTCFullYear() + '-' +
    pad(d.getUTCMonth() + 1) + '-' +
    pad(d.getUTCDate()) + 'T' +
    pad(d.getUTCHours()) + ':' +
    pad(d.getUTCMinutes()) + ':' +
    pad(d.getUTCSeconds()) + '.' +
    (d.getUTCMilliseconds() / 1000).toFixed(3).slice(2, 5) + 'Z'
  );
}

export default _toISOString;
