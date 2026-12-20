// "Cabe no meu bolso?" nº 01 — personagem fictícia, gastos de referência montados pela redação.
// Os valores derivados são calculados com as mesmas funções das ferramentas.
import { regras2026 as regras } from '../regras/2026.js';
import { calcularSalarioLiquido, calcularInss } from '../../lib/calculos/salario.js';
import { taxaMensalEmbutida, taxaAnualEquivalente } from '../../lib/calculos/juros.js';
import { centavos } from '../../lib/calculos/centavos.js';

const bruto = regras.salarioMinimo.valor;
const entra = calcularSalarioLiquido({ bruto, usaValeTransporte: true, regras });

const contas = [
  { rotulo: 'Aluguel', valor: 650 },
  { rotulo: 'Mercado e feira', valor: 480 },
  { rotulo: 'Luz', valor: 90 },
  { rotulo: 'Gás de cozinha', valor: 120 },
  { rotulo: 'Celular e internet', valor: 60 },
  { rotulo: 'Parcela do cartão de loja', valor: 160 },
];
const totalContas = contas.reduce((s, c) => s + c.valor, 0);
const saldoMes = centavos(entra.liquido - totalContas);

const aVista = 2400;
const parcela = 260;
const parcelas = 12;
const totalParcelado = parcela * parcelas;
const taxaMensal = taxaMensalEmbutida(aVista, parcela, parcelas);

// 2ª parcela do 13º: metade do salário, menos o INSS calculado sobre o 13º inteiro (Lei 4.749/1965).
const segundaParcela13 = centavos(bruto - bruto / 2 - calcularInss(bruto, regras.inss.faixas).total);
const precoUsada = 650;

export const geladeira = {
  slug: 'geladeira-12-vezes',
  numero: 1,
  titulo: 'A geladeira quebrou. Dá para comprar outra em 12 vezes ganhando um salário mínimo?',
  tituloCurto: 'A geladeira quebrou. Dá para comprar outra em 12 vezes?',
  faixa: 'Faixa A · 1 salário mínimo',
  foto: 'cozinha simples, geladeira antiga aberta',
  fotoSrc: 'imagens/geladeira.jpg',
  persona: { quem: 'Joana, 34 anos', trabalho: 'CLT, auxiliar de limpeza', casa: 'Aluguel, 2 filhos', cidade: 'São Paulo' },
  regras,
  entra,
  contas,
  totalContas,
  saldoMes,
  decisao: { aVista, parcela, parcelas, totalParcelado, juros: totalParcelado - aVista, taxaMensal, taxaAnual: taxaAnualEquivalente(taxaMensal) },
  caminhos: [
    {
      titulo: 'Usada ou recondicionada, com garantia, à vista',
      itens: [['Preço', precoUsada], ['Paga com', '2ª parcela do 13º'], ['Sobra do 13º', centavos(segundaParcela13 - precoUsada)]],
      texto: `A 2ª parcela do 13º (R$ ${segundaParcela13.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}, já com o INSS descontado) deve ser paga até 20 de dezembro.`,
      veredito: 'aperto',
      melhor: true,
    },
    {
      titulo: 'Nova, à vista',
      itens: [['Preço', aVista], ['Dinheiro disponível', segundaParcela13], ['Falta', centavos(aVista - segundaParcela13)]],
      texto: 'Só seria possível juntando por vários meses, o que não resolve a urgência.',
      veredito: 'nao-cabe',
    },
    {
      titulo: 'Nova, no crediário em 12 vezes',
      itens: [['Total pago', totalParcelado], ['Falta por mês hoje', Math.abs(saldoMes)], ['Falta com a parcela', centavos(Math.abs(saldoMes) + parcela)]],
      texto: 'O buraco do mês quase triplica por um ano. Alto risco de atrasar e virar dívida cara.',
      veredito: 'nao-cabe',
    },
  ],
  fontes: [
    { texto: `Salário mínimo de ${regras.ano} (R$ 1.621) e tabela de contribuição do INSS de ${regras.ano} — conferir na portaria oficial antes da publicação` },
    { texto: 'Vale-transporte: Lei 7.418/1985 (desconto de até 6% do salário-base)' },
    { texto: '13º salário: Lei 4.749/1965 (2ª parcela até 20 de dezembro)' },
    { texto: 'Código de Defesa do Consumidor: Lei 8.078/1990, arts. 26, 49 e 52', link: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm' },
    { texto: 'Tarifa Social: Lei 12.212/2010, com redação da Lei 15.235/2025', link: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12212.htm' },
    { texto: 'Personagem fictícia. Gastos de referência montados pela redação. Revisar quando o salário mínimo de 2027 entrar em vigor.' },
  ],
};
