// À vista ou parcelado: junta o total, os juros e a taxa embutida numa leitura só.
import { centavos } from './centavos.js';
import { taxaMensalEmbutida, taxaAnualEquivalente } from './juros.js';

// Acima disto ao mês, o parcelamento é tratado como caro. Critério editorial provisório.
export const LIMITE_CARO = 0.03;

export const VEREDITOS_PARCELADO = {
  'sem-juros': { tom: 'ok', rotulo: 'Sem juros de verdade', explica: 'O total parcelado é igual ao preço à vista. Parcelar pode fazer sentido, desde que a parcela caiba no seu mês.' },
  juros: { tom: 'aperto', rotulo: 'Tem juros embutidos', explica: 'O parcelado custa mais que o à vista. Se você tem o dinheiro, peça o desconto e pague à vista. Se precisar parcelar, confira se a parcela cabe no mês.' },
  caro: { tom: 'nao', rotulo: 'Juros altos escondidos', explica: 'A taxa embutida passa de 3% ao mês, mais do que qualquer dinheiro guardado rende. Vale negociar o preço à vista, procurar em outra loja ou esperar para juntar.' },
};

export function compararParcelamento({ aVista, parcela, parcelas, primeiraNoAto = false }) {
  const totalParcelado = centavos(parcela * parcelas);
  const juros = centavos(Math.max(0, totalParcelado - aVista));
  // Uma parcela só, paga na hora, é uma compra à vista mais cara: não há prazo, então não há taxa.
  const semPrazo = primeiraNoAto && parcelas <= 1;
  const taxaMensal = semPrazo || juros === 0 ? 0 : taxaMensalEmbutida(aVista, parcela, parcelas, { primeiraNoAto });
  const taxaAnual = taxaAnualEquivalente(taxaMensal);
  const descontoAVista = totalParcelado > 0 ? juros / totalParcelado : 0;
  const veredito = juros === 0 ? 'sem-juros' : semPrazo || taxaMensal > LIMITE_CARO ? 'caro' : 'juros';
  return { aVista, parcela, parcelas, totalParcelado, juros, taxaMensal, taxaAnual, descontoAVista, veredito };
}
