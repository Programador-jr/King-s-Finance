// Testes do calendário financeiro da página inicial.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calendario } from '../src/data/inicio.js';
import { selecionarCalendario } from '../src/lib/calendario.js';

test('calendário: em 20/12 prioriza 2ª parcela do 13º e virada do mínimo, com recorrentes', () => {
  const r = selecionarCalendario(calendario, new Date(2026, 11, 20));
  assert.deepEqual(r.map((i) => i.data), ['Até 20/12', '01/01', '5º dia útil', 'Fim do mês']);
});

test('calendário: em 22/12 vira para 01/01 e Janeiro', () => {
  const r = selecionarCalendario(calendario, new Date(2026, 11, 22));
  assert.deepEqual(r.map((i) => i.data), ['01/01', 'Janeiro', '5º dia útil', 'Fim do mês']);
});

test('calendário: em 15/04 mostra IR e 1ª parcela do 13º', () => {
  const r = selecionarCalendario(calendario, new Date(2026, 3, 15));
  assert.deepEqual(r.map((i) => i.data), ['Mar a mai', 'Até 30/11', '5º dia útil', 'Fim do mês']);
});

test('calendário: em 15/11 mostra 1ª e 2ª parcelas do 13º', () => {
  const r = selecionarCalendario(calendario, new Date(2026, 10, 15));
  assert.deepEqual(r.map((i) => i.data), ['Até 30/11', 'Até 20/12', '5º dia útil', 'Fim do mês']);
});
