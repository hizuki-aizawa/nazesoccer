import copyJa from './ja.js';
import * as barcelonaJa from '../data/barcelona.js';
import * as japanJa from '../data/japan.js';
import {people} from '../data/people.js';

const editions = new Map([
  ['ja', { locale: 'ja', copy: copyJa, graph: {types:barcelonaJa.types,nodes:[...barcelonaJa.nodes,...japanJa.nodes],edges:[...barcelonaJa.edges,...japanJa.edges],people} }],
]);

export function selectEdition(language) {
  const baseLanguage = String(language || '').toLowerCase().split('-')[0];
  return editions.get(baseLanguage) ?? editions.get('ja');
}

export function normalizeSearch(text, locale) {
  const normalized = String(text ?? '').normalize('NFKC').toLocaleLowerCase(locale);
  return locale === 'ja'
    ? normalized.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
    : normalized;
}
