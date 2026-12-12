/**
 * Until an analytics key is connected the footer shows the number of public
 * GitHub repositories, a real figure, instead of an invented visitor total.
 * `reposFallback` is the count on 2026-12-13, used if GitHub is unreachable.
 */
export const visitorCountConfig = {
  reposFallback: 48,
} as const;
