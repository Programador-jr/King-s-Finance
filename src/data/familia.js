// Sites da família Kings, todos servidos em kingsnewsletter.com. A Finance é o site atual.
const raiz = 'https://kingsnewsletter.com';
export const familia = [
  { chave: 'newsletter', nome: "King's Newsletter", resumo: 'A edição e as notícias', href: `${raiz}/` },
  { chave: 'economy', nome: "King's Economy", resumo: 'Mercado, indicadores e bolsa', href: `${raiz}/economy` },
  { chave: 'legis', nome: "King's Legis", resumo: 'Política e quem decide', href: `${raiz}/legis` },
  { chave: 'sports', nome: "King's Sports", resumo: 'Jogos, tabelas e estatísticas', href: `${raiz}/sports` },
  { chave: 'finance', nome: "King's Finance", resumo: 'Dinheiro de verdade', href: `${raiz}/finance`, atual: true },
];
