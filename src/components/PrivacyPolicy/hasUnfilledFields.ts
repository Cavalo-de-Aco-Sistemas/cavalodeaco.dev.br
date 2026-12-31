/**
 * The apps mark what is still to be filled in as "[...]". A policy with any bracket left is a
 * draft and must not be published.
 */
export function hasUnfilledFields(markdown: string) {
  return /[[\]]/.test(markdown);
}
