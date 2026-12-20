// Estimativa das verbas de rescisão de empregado CLT (valores brutos, antes de INSS e IR).
// Datas no formato 'AAAA-MM-DD'. Toda a conta é feita em UTC para não depender do fuso do aparelho.
import { centavos } from './centavos.js';

export const TIPOS_RESCISAO = {
  'sem-justa-causa': { rotulo: 'Demissão sem justa causa', multa: 0.4, saqueFgts: 1, seguro: true },
  acordo: { rotulo: 'Acordo entre as partes', multa: 0.2, saqueFgts: 0.8, seguro: false },
  'pedido-de-demissao': { rotulo: 'Pedido de demissão', multa: 0, saqueFgts: 0, seguro: false },
  'justa-causa': { rotulo: 'Demissão por justa causa', multa: 0, saqueFgts: 0, seguro: false },
};

const DIA = 86400000;
export const lerData = (texto) => {
  const [a, m, d] = String(texto).split('-').map(Number);
  if (!a || !m || !d) return null;
  const data = new Date(Date.UTC(a, m - 1, d));
  return Number.isNaN(data.getTime()) ? null : data;
};
const somarDias = (data, dias) => new Date(data.getTime() + dias * DIA);
const fimDoMes = (a, m) => new Date(Date.UTC(a, m + 1, 0));
const somarMeses = (data, meses) => {
  const alvo = new Date(Date.UTC(data.getUTCFullYear(), data.getUTCMonth() + meses, 1));
  const ultimo = fimDoMes(alvo.getUTCFullYear(), alvo.getUTCMonth()).getUTCDate();
  return new Date(Date.UTC(alvo.getUTCFullYear(), alvo.getUTCMonth(), Math.min(data.getUTCDate(), ultimo)));
};
const diasEntre = (inicio, fim) => Math.round((fim - inicio) / DIA) + 1; // inclui os dois dias

/** Anos completos de casa entre a admissão e a saída. */
export function anosCompletos(admissao, saida) {
  let anos = 0;
  while (somarMeses(admissao, (anos + 1) * 12) <= somarDias(saida, 1)) anos += 1;
  return anos;
}

/** Aviso prévio proporcional: 30 dias + 3 por ano completo, até 90 (Lei 12.506/2011). */
export const diasDeAviso = (anos) => Math.min(90, 30 + 3 * anos);

/** Avos de 13º no ano da saída: mês com 15 dias ou mais trabalhados conta como inteiro (Lei 4.090/1962). */
export function avosDecimoTerceiro(admissao, fim) {
  const ano = fim.getUTCFullYear();
  let avos = 0;
  for (let m = 0; m <= fim.getUTCMonth(); m += 1) {
    const inicioMes = new Date(Date.UTC(ano, m, 1));
    const de = admissao > inicioMes ? admissao : inicioMes;
    const ate = fim < fimDoMes(ano, m) ? fim : fimDoMes(ano, m);
    if (ate >= de && diasEntre(de, ate) >= 15) avos += 1;
  }
  return avos;
}

/** Avos de férias proporcionais desde o último aniversário da admissão (fração de 15 dias ou mais conta como mês). */
export function avosFerias(admissao, fim) {
  const anos = anosCompletos(admissao, fim);
  const inicio = somarMeses(admissao, anos * 12);
  let meses = 0;
  while (somarMeses(inicio, meses + 1) <= somarDias(fim, 1)) meses += 1;
  const resto = diasEntre(somarMeses(inicio, meses), fim);
  return Math.min(12, meses + (resto >= 15 ? 1 : 0));
}

/**
 * Estima as verbas da rescisão.
 * avisoIndenizado: a empresa paga o aviso em vez de pedir que ele seja trabalhado (só sem justa causa e acordo).
 * O aviso indenizado conta como tempo de serviço e "projeta" a data de saída para o 13º e as férias.
 */
export function calcularRescisao({ salario, admissao, saida, tipo = 'sem-justa-causa', avisoIndenizado = true, feriasVencidas = false, saldoFgts = 0 }) {
  const ini = lerData(admissao);
  const fim = lerData(saida);
  const regra = TIPOS_RESCISAO[tipo];
  if (!ini || !fim || fim < ini || !regra || !(salario > 0)) return { valido: false };

  const diaria = salario / 30;
  const anos = anosCompletos(ini, fim);
  const temAviso = avisoIndenizado && (tipo === 'sem-justa-causa' || tipo === 'acordo');
  const diasAvisoCheio = diasDeAviso(anos);
  const diasAviso = temAviso ? (tipo === 'acordo' ? Math.floor(diasAvisoCheio / 2) : diasAvisoCheio) : 0;
  const fimProjetado = somarDias(fim, diasAviso);
  const justa = tipo === 'justa-causa';

  const diasNoMes = Math.min(30, fim.getUTCDate());
  const verbas = [];
  const add = (chave, rotulo, valor, detalhe) => { if (valor > 0) verbas.push({ chave, rotulo, valor: centavos(valor), detalhe }); };

  add('saldo', 'Saldo de salário', diaria * diasNoMes, `${diasNoMes} dia(s) trabalhados no mês da saída`);
  add('aviso', 'Aviso prévio indenizado', diaria * diasAviso, `${diasAviso} dias${tipo === 'acordo' ? ' (metade, no acordo)' : ''}`);
  const avos13 = justa ? 0 : avosDecimoTerceiro(ini, fimProjetado);
  // Se a projeção do aviso passar para o ano seguinte, o 13º do ano da saída fica inteiro.
  const avos13Final = !justa && fimProjetado.getUTCFullYear() > fim.getUTCFullYear() ? 12 : avos13;
  add('decimo', '13º proporcional', (salario * avos13Final) / 12, `${avos13Final}/12`);
  const avosF = justa ? 0 : avosFerias(ini, fimProjetado);
  add('ferias', 'Férias proporcionais', (salario * avosF) / 12, `${avosF}/12`);
  add('terco', '1/3 das férias proporcionais', (salario * avosF) / 12 / 3, 'um terço a mais');
  if (feriasVencidas) {
    add('vencidas', 'Férias vencidas', salario, 'período completo não tirado');
    add('terco-vencidas', '1/3 das férias vencidas', salario / 3, 'um terço a mais');
  }

  const totalVerbas = centavos(verbas.reduce((s, v) => s + v.valor, 0));
  const fgts = Math.max(0, saldoFgts || 0);
  const multaFgts = centavos(fgts * regra.multa);
  const saqueFgts = centavos(fgts * regra.saqueFgts + multaFgts);

  return {
    valido: true, tipo, rotulo: regra.rotulo, anos, diasAviso, verbas, totalVerbas,
    multaFgts, percentualMulta: regra.multa, saqueFgts, podeSacarFgts: regra.saqueFgts > 0,
    seguroDesemprego: regra.seguro,
    prazoPagamento: somarDias(fim, 10).toISOString().slice(0, 10),
  };
}
