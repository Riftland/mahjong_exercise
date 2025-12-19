/**
 * Rearranges array elements randomly
 * @param {unknown} array
 * @returns same array received, but rearranged
 */
function shuffle(array) {
  for (let i = array.length; --i; ) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Adds or removes a class from a list of HTML elements
 * @param {string} action
 * @param  {...HTMLElement} elements
 */
function toggle(action, ...elements) {
  elements.forEach((item) => item.classList.toggle(action));
}
