// Divisor do salário: distribui a renda pelas contas do mês, da mais essencial para a menos essencial.
import { centavos } from './centavos.js';

/**
 * Ordem de prioridade. nivel 1 protege a casa e a saúde; 2 mantém o trabalho e a família funcionando;
 * 3 são as dívidas (negociáveis); 4 é o resto.
 */
export const PRIORIDADES = [
  { chave: 'moradia', rotulo: 'Moradia', exemplo: 'aluguel, prestação, condomínio', nivel: 1 },
  { chave: 'comida', rotulo: 'Comida', exemplo: 'mercado, feira, gás de cozinha', nivel: 1 },
  { chave: 'contas', rotulo: 'Luz e água', exemplo: 'contas de consumo da casa', nivel: 1 },
  { chave: 'saude', rotulo: 'Saúde', exemplo: 'remédios de uso contínuo', nivel: 1 },
  { chave: 'transporte', rotulo: 'Transporte', exemplo: 'ônibus, combustível para trabalhar', nivel: 2 },
  { chave: 'filhos', rotulo: 'Filhos e escola', exemplo: 'material, creche, fraldas', nivel: 2 },
  { chave: 'comunicacao', rotulo: 'Celular e internet', exemplo: 'plano básico', nivel: 2 },
  { chave: 'dividas', rotulo: 'Parcelas e dívidas', exemplo: 'cartão, crediário, empréstimo', nivel: 3 },
  { chave: 'outros', rotulo: 'Outros gastos', exemplo: 'lazer, presentes, assinaturas', nivel: 4 },
];

/**
 * @param {number} renda   dinheiro que entra no mês (líquido)
 * @param {Record<string, number>} gastos  valor de cada chave de PRIORIDADES
 */
export function dividirSalario(renda, gastos) {
  let resta = Math.max(0, renda);
  const itens = PRIORIDADES.map((p) => {
    const valor = Math.max(0, Number(gastos[p.chave]) || 0);
    const coberto = centavos(Math.min(valor, resta));
    resta = centavos(resta - coberto);
    const status = valor === 0 ? 'vazio' : coberto >= valor ? 'pago' : coberto > 0 ? 'parcial' : 'descoberto';
    return { ...p, valor, coberto, falta: centavos(valor - coberto), status, fracaoDaRenda: renda > 0 ? valor / renda : 0 };
  });
  const total = centavos(itens.reduce((s, i) => s + i.valor, 0));
  const saldo = centavos(renda - total);
  const essenciais = centavos(itens.filter((i) => i.nivel === 1).reduce((s, i) => s + i.valor, 0));
  return { renda, itens, total, saldo, essenciais, essenciaisCobertos: essenciais <= renda };
}
