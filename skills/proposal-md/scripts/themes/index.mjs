// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.
// A theme sets its variables (vars), body size (fs, in pt) and line height (lh),
// and adds CSS scoped to .theme-<id> for the cover and every component.

import studio from './studio.mjs';
import consultancy from './consultancy.mjs';
import trades from './trades.mjs';
import tech from './tech.mjs';
import elegant from './elegant.mjs';

const LIST = [studio, consultancy, trades, tech, elegant];
export const THEMES = Object.fromEntries(LIST.map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'consultancy';
