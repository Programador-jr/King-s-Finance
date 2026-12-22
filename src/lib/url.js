// Monta links respeitando o caminho base do site (/finance).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** url('ferramentas/salario-liquido') -> '/finance/ferramentas/salario-liquido' */
export const url = (caminho = '') => `${base}/${caminho.replace(/^\//, '')}`;

/** Domínio público: o site é servido em kingsnewsletter.com/finance por um rewrite da newsletter. */
export const SITE = 'https://kingsnewsletter.com';

/** enderecoPublico('sobre') -> 'https://kingsnewsletter.com/finance/sobre'; sem caminho, a home. */
export const enderecoPublico = (caminho = '') => {
  const limpo = caminho.replace(/^\/|\/$/g, '');
  return limpo ? `${SITE}${base}/${limpo}` : `${SITE}${base}`;
};
