/**
 * Host half of dsh-ChatGPT-theme.
 *
 * The theme is entirely a Client-side presentation layer: it overrides the
 * Host theme's alias tokens through `ctx.theme.overrideTokens` and inserts a
 * small scoped stylesheet. The Host half only gives the bundle its plugin row.
 */
export const name = 'dsh-chatgpt-theme';

export function apply() {}
