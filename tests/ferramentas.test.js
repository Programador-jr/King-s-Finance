// Testes das ferramentas novas: divisor do salário, juros com entrada e checklist anti-golpe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dividirSalario } from '../src/lib/calculos/divisor.js';
import { taxaMensalEmbutida } from '../src/lib/calculos/juros.js';
import { avaliarGolpe } from '../src/lib/golpe.js';

test('divisor: renda cobre tudo e sobra', () => {
  const r = dividirSalario(2000, { moradia: 700, comida: 500, dividas: 200 });
  assert.equal(r.total, 1400);
  assert.equal(r.saldo, 600);
  assert.ok(r.itens.filter((i) => i.valor > 0).every((i) => i.status === 'pago'));
  assert.equal(r.essenciaisCobertos, true);
});

test('divisor: dinheiro acaba e o que é menos essencial fica descoberto', () => {
  const r = dividirSalario(1402.16, { moradia: 650, comida: 600, contas: 90, transporte: 100, dividas: 160 });
  const por = Object.fromEntries(r.itens.map((i) => [i.chave, i]));
  assert.equal(por.moradia.status, 'pago');
  assert.equal(por.comida.status, 'pago');
  assert.equal(por.contas.status, 'pago');
  assert.equal(por.transporte.status, 'parcial');
  assert.equal(por.transporte.coberto, 62.16);
  assert.equal(por.dividas.status, 'descoberto');
  assert.equal(por.dividas.falta, 160);
  assert.equal(r.saldo, -197.84);
});

test('divisor: valores vazios ou negativos não atrapalham', () => {
  const r = dividirSalario(1000, { moradia: -50, comida: 'abc' });
  assert.equal(r.total, 0);
  assert.equal(r.saldo, 1000);
});

test('juros embutidos com a primeira parcela no ato', () => {
  // 3 x R$ 100 (1 + 2) contra R$ 290 à vista: 100 + 100/(1+i) + 100/(1+i)^2 = 290
  const i = taxaMensalEmbutida(290, 100, 3, { primeiraNoAto: true });
  assert.ok(Math.abs(i - 0.03489) < 0.0002);
  // A mesma compra sem entrada tem taxa menor (o dinheiro fica mais tempo com você).
  assert.ok(taxaMensalEmbutida(290, 100, 3) < i);
  assert.equal(taxaMensalEmbutida(300, 100, 3, { primeiraNoAto: true }), 0);
});

test('checklist anti-golpe', () => {
  assert.equal(avaliarGolpe({}).resultado, 'sem-sinais');
  assert.equal(avaliarGolpe({ urgencia: true }).resultado, 'atencao');
  assert.equal(avaliarGolpe({ senha: true }).resultado, 'golpe');
  assert.equal(avaliarGolpe({ urgencia: true, link: true, oferta: true }).resultado, 'golpe');
});

test('à vista ou parcelado: leitura da oferta', async () => {
  const { compararParcelamento } = await import('../src/lib/calculos/parcelado.js');
  const geladeira = compararParcelamento({ aVista: 2400, parcela: 260, parcelas: 12 });
  assert.equal(geladeira.totalParcelado, 3120);
  assert.equal(geladeira.juros, 720);
  assert.equal(geladeira.veredito, 'caro');
  assert.ok(Math.abs(geladeira.descontoAVista - 720 / 3120) < 1e-9);
  assert.equal(compararParcelamento({ aVista: 1200, parcela: 100, parcelas: 12 }).veredito, 'sem-juros');
  assert.equal(compararParcelamento({ aVista: 1150, parcela: 100, parcelas: 12 }).veredito, 'juros');
  const umaNoAto = compararParcelamento({ aVista: 100, parcela: 110, parcelas: 1, primeiraNoAto: true });
  assert.equal(umaNoAto.taxaMensal, 0);
  assert.equal(umaNoAto.veredito, 'caro');
});

// ---- Simulador de dívidas, rescisão, 13º e férias ----
import { simularDivida, simularDividas } from '../src/lib/calculos/dividas.js';
import { calcularRescisao, diasDeAviso } from '../src/lib/calculos/rescisao.js';
import { calcularDecimoTerceiro, calcularFerias, planejarFerias } from '../src/lib/calculos/decimo-ferias.js';
import { regras2026 } from '../src/data/regras/2026.js';

test('dívida: pagamento que não cobre os juros nunca quita', () => {
  const r = simularDivida({ saldo: 1000, taxaMensal: 0.1, pagamento: 100 });
  assert.equal(r.quita, false);
  assert.equal(r.jurosPrimeiroMes, 100);
});

test('dívida: sem juros quita em saldo / pagamento meses', () => {
  const r = simularDivida({ saldo: 1000, taxaMensal: 0, pagamento: 100 });
  assert.equal(r.meses, 10);
  assert.equal(r.juros, 0);
});

test('dívida: 2% ao mês com R$ 100 por mês leva 12 meses', () => {
  const r = simularDivida({ saldo: 1000, taxaMensal: 0.02, pagamento: 100 });
  assert.equal(r.meses, 12);
  assert.ok(r.juros > 120 && r.juros < 130, `juros ${r.juros}`);
});

test('dívidas: ordena pela maior taxa e soma os totais', () => {
  const r = simularDividas([
    { nome: 'Crediário', saldo: 600, taxaMensal: 0.05, pagamento: 100 },
    { nome: 'Rotativo', saldo: 800, taxaMensal: 0.14, pagamento: 150 },
    { nome: 'Vazia', saldo: 0, taxaMensal: 0.2, pagamento: 0 },
  ]);
  assert.deepEqual(r.itens.map((d) => d.nome), ['Rotativo', 'Crediário']);
  assert.equal(r.itens[0].prioridade, 1);
  assert.equal(r.saldoTotal, 1400);
  assert.equal(r.algumaNaoQuita, false);
});

test('rescisão: aviso prévio proporcional vai até 90 dias', () => {
  assert.equal(diasDeAviso(0), 30);
  assert.equal(diasDeAviso(3), 39);
  assert.equal(diasDeAviso(25), 90);
});

const base = { salario: 3000, admissao: '2023-03-10', saida: '2026-10-20', saldoFgts: 10000 };
const valor = (r, chave) => r.verbas.find((v) => v.chave === chave)?.valor ?? 0;

test('rescisão sem justa causa com aviso indenizado projeta 13º e férias', () => {
  const r = calcularRescisao({ ...base, tipo: 'sem-justa-causa' });
  assert.equal(r.anos, 3);
  assert.equal(r.diasAviso, 39);
  assert.equal(valor(r, 'saldo'), 2000);
  assert.equal(valor(r, 'aviso'), 3900);
  assert.equal(valor(r, 'decimo'), 2750);
  assert.equal(valor(r, 'ferias'), 2250);
  assert.equal(valor(r, 'terco'), 750);
  assert.equal(r.totalVerbas, 11650);
  assert.equal(r.multaFgts, 4000);
  assert.equal(r.saqueFgts, 14000);
  assert.equal(r.prazoPagamento, '2026-10-30');
  assert.equal(r.seguroDesemprego, true);
});

test('rescisão por acordo: metade do aviso e multa de 20%', () => {
  const r = calcularRescisao({ ...base, tipo: 'acordo' });
  assert.equal(r.diasAviso, 19);
  assert.equal(valor(r, 'decimo'), 2500);
  assert.equal(r.totalVerbas, 9066.67);
  assert.equal(r.multaFgts, 2000);
  assert.equal(r.seguroDesemprego, false);
});

test('rescisão por justa causa: só saldo e férias vencidas', () => {
  const r = calcularRescisao({ ...base, tipo: 'justa-causa', feriasVencidas: true });
  assert.equal(r.totalVerbas, 6000);
  assert.equal(r.multaFgts, 0);
  assert.equal(r.podeSacarFgts, false);
});

test('rescisão: datas inválidas não calculam', () => {
  assert.equal(calcularRescisao({ ...base, saida: '2020-01-01' }).valido, false);
});

test('13º de um salário mínimo de 2026 fica igual ao líquido sem vale-transporte', () => {
  const r = calcularDecimoTerceiro({ salario: 1621, meses: 12, regras: regras2026 });
  assert.equal(r.primeira, 810.5);
  assert.equal(r.inss, 121.58);
  assert.equal(r.segunda, 688.92);
  assert.equal(r.liquido, 1499.42);
});

test('férias de 30 dias com 1/3 e INSS progressivo', () => {
  const r = calcularFerias({ salario: 3000, dias: 30, regras: regras2026 });
  assert.equal(r.bruto, 4000);
  assert.equal(r.inss, 368.6);
  assert.equal(r.liquido, 3631.4);
});

test('férias vendendo 10 dias: abono sem INSS', () => {
  const r = calcularFerias({ salario: 3000, dias: 30, venderDias: 10, regras: regras2026 });
  assert.equal(r.dias, 20);
  assert.equal(r.abono, 1000);
  assert.equal(r.inss, 215.69);
  assert.equal(r.liquido, 3784.31);
});

test('férias com média de adicionais e adiantamento da 1ª parcela do 13º', () => {
  const r = calcularFerias({ salario: 2400, mediaAdicionais: 600, dias: 30, adiantarDecimo: true, regras: regras2026 });
  assert.equal(r.ferias, 3000);
  assert.equal(r.terco, 1000);
  assert.equal(r.adiantamento13, 1500);
  assert.equal(r.inss, 368.6);
  assert.equal(r.bruto, 5500);
  assert.equal(r.liquido, 5131.4);
});

test('planejarFerias: férias de 30 dias em abril zeram o saldo de abril e pagam 2 dias antes', () => {
  const p = planejarFerias({
    salario: 3000,
    mesesTrabalho: 18,
    dias: 30,
    dataInicio: '2027-04-01',
    diaFechamento: 25,
    regras: regras2026,
  });
  assert.equal(p.periodoCompleto, true);
  assert.equal(p.cronograma.dataPagamentoBr, '30/03/2027');
  assert.equal(p.cronograma.dataFimBr, '30/04/2027');
  assert.equal(p.cronograma.dataRetornoBr, '01/05/2027');
  assert.equal(p.cronograma.inicioPertoDoPagamento, true);
  assert.equal(p.cronograma.inicioAposFechamento, false);
  assert.equal(p.cronograma.mesesImpactados.length, 1);
  assert.equal(p.cronograma.mesesImpactados[0].diasTrabalhados, 0);
  assert.equal(p.cronograma.mesesImpactados[0].saldoBruto, 0);
});

test('planejarFerias: férias cruzando dois meses, < 12 meses de empresa e após fechamento da folha', () => {
  const p = planejarFerias({
    salario: 3000,
    mesesTrabalho: 8,
    dias: 30,
    dataInicio: '2027-01-25',
    diaFechamento: 20,
    regras: regras2026,
  });
  assert.equal(p.periodoCompleto, false);
  assert.equal(p.mesesFaltando, 4);
  assert.equal(p.diasProporcionais, 20);
  assert.equal(p.cronograma.dataPagamentoBr, '23/01/2027');
  assert.equal(p.cronograma.dataRetornoBr, '24/02/2027');
  assert.equal(p.cronograma.inicioAposFechamento, true);
  assert.equal(p.cronograma.mesesImpactados.length, 2);
  assert.equal(p.cronograma.mesesImpactados[0].diasFerias, 7);
  assert.equal(p.cronograma.mesesImpactados[0].diasTrabalhados, 24);
  assert.equal(p.cronograma.mesesImpactados[1].diasFerias, 23);
  assert.equal(p.cronograma.mesesImpactados[1].diasTrabalhados, 5);
});
