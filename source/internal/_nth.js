/**
 * @param {int} offset
 * @param {readonly int[]} list
 * @returns {int}
 * @requires -list.length <= offset && offset < list.length
 * @ensures implies(offset < 0, result === list[list.length + offset])
 * @ensures implies(offset >= 0, result === list[offset])
 */
export default function _nth(offset, list) {
  var idx = offset < 0 ? list.length + offset : offset;
  return list[idx];
}
