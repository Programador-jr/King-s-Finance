// /finance/sitemap.xml: todas as páginas publicadas, menos a busca e a 404.
import { editorias } from '../data/conteudos.js';
import { enderecoPublico } from '../lib/url.js';

const FORA = new Set(['404', 'buscar']);

export function GET() {
  const paginas = Object.keys(import.meta.glob('./**/*.astro'))
    .map((arquivo) => arquivo.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
    .filter((caminho) => !FORA.has(caminho) && !caminho.includes('['));
  // As páginas de editoria vêm de [editoria].astro; Ferramentas já tem página própria.
  const caminhos = [...new Set([...paginas, ...editorias.map((e) => e.slug)])].sort();
  const urls = caminhos.map((caminho) => `  <url><loc>${enderecoPublico(caminho)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
