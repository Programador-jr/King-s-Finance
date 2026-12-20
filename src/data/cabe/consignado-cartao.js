// "Cabe no meu bolso?" nº 02 — personagem fictício, gastos e taxas de referência montados pela redação.
// Os valores derivados são calculados com as mesmas funções das ferramentas.
import { regras2026 as regras } from '../regras/2026.js';
import { calcularSalarioLiquido } from '../../lib/calculos/salario.js';
import { simularDivida } from '../../lib/calculos/dividas.js';
import { centavos } from '../../lib/calculos/centavos.js';
import { veredito } from '../../lib/calculos/veredito.js';

const bruto = 2400;
const entra = calcularSalarioLiquido({ bruto, usaValeTransporte: true, regras });

const contas = [
  { rotulo: 'Aluguel', valor: 800 },
  { rotulo: 'Mercado e feira', valor: 650 },
  { rotulo: 'Luz e água', valor: 180 },
  { rotulo: 'Gás de cozinha', valor: 120 },
  { rotulo: 'Celular e internet', valor: 70 },
];
const totalContas = contas.reduce((s, c) => s + c.valor, 0);
const saldoMes = centavos(entra.liquido - totalContas);

const divida = 3000;
const taxaRotativo = 0.14; // ilustrativa
const minimoDaFatura = 300;
const jurosRotativoMes = centavos(divida * taxaRotativo);

// Parcela fixa (tabela Price).
const prestacao = (valor, taxa, n) => centavos((valor * taxa) / (1 - (1 + taxa) ** -n));

const consignado = { taxa: 0.03, parcelas: 24 }; // ilustrativa, abaixo do teto usual do mercado
consignado.parcela = prestacao(divida, consignado.taxa, consignado.parcelas);
consignado.total = centavos(consignado.parcela * consignado.parcelas);

// Parcelamento da fatura: juros e encargos limitados a 100% do valor original (Lei 14.690/2023).
const parcelamento = { parcelas: 24, total: divida * 2 };
parcelamento.parcela = centavos(parcelamento.total / parcelamento.parcelas);

const sobraConsignado = centavos(saldoMes - consignado.parcela);
const sobraParcelamento = centavos(saldoMes - parcelamento.parcela);
const soMinimo = simularDivida({ saldo: divida, taxaMensal: taxaRotativo, pagamento: minimoDaFatura });

export const consignadoCartao = {
  slug: 'consignado-para-quitar-cartao',
  numero: 2,
  titulo: 'Vale pegar consignado para quitar o cartão? A conta de quem ganha R$ 2.400',
  tituloCurto: 'Vale pegar consignado para quitar o cartão?',
  faixa: 'Faixa B · cerca de 1,5 salário mínimo',
  foto: 'mesa com fatura de cartão de crédito e celular com app do banco',
  fotoSrc: 'imagens/consignado-cartao.jpg',
  persona: { quem: 'Carlos, 41 anos', trabalho: 'CLT, operador de caixa', casa: 'Aluguel, mora com a esposa', cidade: 'Belo Horizonte' },
  regras,
  entra,
  contas,
  totalContas,
  saldoMes,
  divida,
  taxaRotativo,
  jurosRotativoMes,
  minimoDaFatura,
  soMinimo,
  consignado,
  parcelamento,
  sobraConsignado,
  vereditoConsignado: veredito(sobraConsignado, entra.liquido),
  caminhos: [
    {
      titulo: `Consignado CLT em ${consignado.parcelas} vezes, para quitar o cartão`,
      itens: [['Parcela', consignado.parcela], ['Total pago', consignado.total], ['Sobra no mês', sobraConsignado]],
      texto: `Troca juros de ${Math.round(taxaRotativo * 100)}% ao mês por ${Math.round(consignado.taxa * 100)}% ao mês. Só funciona se o cartão ficar guardado até o fim.`,
      veredito: veredito(sobraConsignado, entra.liquido),
      melhor: true,
    },
    {
      titulo: `Parcelamento da fatura em ${parcelamento.parcelas} vezes`,
      itens: [['Parcela (até)', parcelamento.parcela], ['Total pago (até)', parcelamento.total], ['Sobra no mês', sobraParcelamento]],
      texto: 'Com o limite de 100% da lei, a dívida pode dobrar, mas não passa disso. A parcela não cabe no mês do Carlos.',
      veredito: veredito(sobraParcelamento, entra.liquido),
    },
    {
      titulo: 'Seguir pagando o mínimo da fatura',
      itens: [['Pagamento', minimoDaFatura], ['Juros do mês', jurosRotativoMes], ['Fim da dívida', 'não termina']],
      texto: 'Os juros do mês são maiores que o pagamento: a dívida cresce até bater no limite da lei.',
      veredito: 'nao-cabe',
    },
  ],
  fontes: [
    { texto: `Salário mínimo, tabela do INSS e vale-transporte de ${regras.ano}: ver regras usadas nas ferramentas (conferir na portaria oficial)` },
    { texto: 'Lei 14.690/2023 e Resolução CMN 5.112/2023: juros e encargos do rotativo e do parcelamento da fatura limitados a 100% do valor original', link: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14690.htm' },
    { texto: 'Programa Crédito do Trabalhador (MP 1.292/2025): consignado para empregados CLT pela Carteira de Trabalho Digital' },
    { texto: 'Taxas de 14% (rotativo) e 3% ao mês (consignado) são ilustrativas. Consulte as taxas por banco no site do Banco Central.', link: 'https://www.bcb.gov.br/estatisticas/txjuros' },
    { texto: 'Personagem fictício. Gastos de referência montados pela redação.' },
  ],
};
