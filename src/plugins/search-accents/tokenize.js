// Takes the place of the search's utils/tokenize.js (see index.js): the same split, without accents.
import { withoutAccents } from './withoutAccents';

export function tokenize(text) {
  return withoutAccents(text).toLowerCase().match(/[^-\s]+/g) || [];
}
