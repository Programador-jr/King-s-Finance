// Simulador de dívidas: quanto tempo e quanto juro até quitar, pagando um valor fixo por mês.
import { centavos } from './centavos.js';

export const LIMITE_MESES = 600; // 50 anos: acima disso a dívida, na prática, não acaba.

/**
 * Simula uma dívida com juros compostos mensais e pagamento fixo.
 * Retorna quita=false quando o pagamento não cobre nem os juros do mês (a dívida cresce para sempre).
 */
export function simularDivida({ saldo, taxaMensal, pagamento }) {
  const s = Math.max(0, saldo || 0);
  const taxa = Math.max(0, taxaMensal || 0);
  const pag = Math.max(0, pagamento || 0);
  const jurosPrimeiroMes = centavos(s * taxa);
  if (s === 0) return { saldo: 0, taxaMensal: taxa, pagamento: pag, quita: true, meses: 0, totalPago: 0, juros: 0, jurosPrimeiroMes: 0 };
  if (pag <= jurosPrimeiroMes) {
    return { saldo: s, taxaMensal: taxa, pagamento: pag, quita: false, meses: null, totalPago: null, juros: null, jurosPrimeiroMes };
  }
  let restante = s;
  let totalPago = 0;
  let meses = 0;
  while (restante > 0.004 && meses < LIMITE_MESES) {
    restante += restante * taxa;
    const pago = Math.min(pag, restante);
    restante -= pago;
    totalPago += pago;
    meses += 1;
  }
  const quita = restante <= 0.004;
  return {
    saldo: s, taxaMensal: taxa, pagamento: pag, quita, meses: quita ? meses : null,
    totalPago: quita ? centavos(totalPago) : null, juros: quita ? centavos(totalPago - s) : null, jurosPrimeiroMes,
  };
}

/**
 * Simula várias dívidas e indica a ordem de prioridade: juros mais altos primeiro.
 * Dívidas sem saldo são ignoradas.
 */
export function simularDividas(lista) {
  const itens = lista
    .filter((d) => (d.saldo || 0) > 0)
    .map((d) => ({ nome: d.nome, ...simularDivida(d) }))
    .sort((a, b) => b.taxaMensal - a.taxaMensal)
    .map((d, i) => ({ ...d, prioridade: i + 1 }));
  const quitaveis = itens.filter((d) => d.quita);
  return {
    itens,
    saldoTotal: centavos(itens.reduce((s, d) => s + d.saldo, 0)),
    pagamentoTotal: centavos(itens.reduce((s, d) => s + d.pagamento, 0)),
    jurosTotal: centavos(quitaveis.reduce((s, d) => s + d.juros, 0)),
    mesesAteQuitarTudo: itens.length && itens.every((d) => d.quita) ? Math.max(...itens.map((d) => d.meses)) : null,
    algumaNaoQuita: itens.some((d) => !d.quita),
  };
}
