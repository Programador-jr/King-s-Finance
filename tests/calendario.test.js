// Testes do motor do Calendário do Bolso (feriados, 5º dia útil, FGTS, Bolsa Família e grade mensal).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calendario } from '../src/data/inicio.js';
import {
  pascoa,
  quintoDiaUtil,
  diaDepositoFgts,
  janelaBolsaFamilia,
  gradeDoMes,
  selecionarCalendario,
} from '../src/lib/calendario.js';

test('páscoa: calcula datas oficiais conhecidas (2026 e 2027)', () => {
  const p2026 = pascoa(2026);
  assert.equal(p2026.getUTCMonth() + 1, 4);
  assert.equal(p2026.getUTCDate(), 5);
  const p2027 = pascoa(2027);
  assert.equal(p2027.getUTCMonth() + 1, 3);
  assert.equal(p2027.getUTCDate(), 28);
});

test('5º dia útil (CLT com sábado útil): janeiro/2027 pula 01/01 (feriado) e domingo 03/01', () => {
  // Jan 2027: 01 sex (feriado), 02 sáb (1º), 03 dom, 04 seg (2º), 05 ter (3º), 06 qua (4º), 07 qui (5º)
  assert.equal(quintoDiaUtil(2027, 1), 7);
});

test('depósito do FGTS: antecipa quando dia 20 cai em fim de semana ou feriado', () => {
  // Dez 2026: 20/12 é domingo -> antecipa para sexta 18/12
  assert.equal(diaDepositoFgts(2026, 12), 18);
  // Nov 2026: 20/11 é feriado (Consciência Negra) -> antecipa para quinta 19/11
  assert.equal(diaDepositoFgts(2026, 11), 19);
});

test('Bolsa Família: retorna exatamente 10 dias úteis bancários no fim do mês', () => {
  const bf = janelaBolsaFamilia(2027, 1);
  assert.equal(bf.dias.length, 10);
  assert.equal(bf.inicio, bf.dias[0]);
  assert.equal(bf.fim, bf.dias[9]);
  // Dezembro encerra antes do Natal
  const bfDez = janelaBolsaFamilia(2026, 12);
  assert.equal(bfDez.dias.length, 10);
  assert.ok(bfDez.fim <= 23);
});

test('gradeDoMes: gera células corretas e inclui eventos oficiais de dezembro/2026', () => {
  const g = gradeDoMes(2026, 12);
  assert.equal(g.nomeMes, 'Dezembro');
  assert.equal(g.celulas.filter((c) => c.dia !== null).length, 31);
  const ids = g.eventos.map((e) => e.id);
  assert.ok(ids.includes('salario-clt'));
  assert.ok(ids.includes('fgts-deposito'));
  assert.ok(ids.includes('bolsa-familia'));
  assert.ok(ids.includes('decimo-segunda'));
  assert.ok(ids.includes('feriado-12-25'));
});

test('calendário da home: aponta todos os itens para /calendario#<id> e prioriza próximos marcos', () => {
  assert.ok(calendario.every((i) => i.caminho === `calendario#${i.id}`));
  const rDez = selecionarCalendario(calendario, new Date(2026, 11, 20));
  assert.deepEqual(rDez.map((i) => i.id), ['decimo-segunda', 'salario-minimo', 'salario-clt', 'fgts-deposito']);
  const rAbr = selecionarCalendario(calendario, new Date(2026, 3, 15));
  assert.deepEqual(rAbr.map((i) => i.id), ['imposto-de-renda', 'decimo-primeira', 'salario-clt', 'fgts-deposito']);
});
