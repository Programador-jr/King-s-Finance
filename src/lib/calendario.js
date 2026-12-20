// Seleciona as próximas datas relevantes do calendário financeiro a partir de uma data de referência.

const DIA_MS = 24 * 60 * 60 * 1000;

function diasAteProximaOcorrencia(mes, dia, referencia) {
  const ano = referencia.getFullYear();
  const hoje = new Date(ano, referencia.getMonth(), referencia.getDate());
  let alvo = new Date(ano, mes - 1, dia);
  if (alvo < hoje) alvo = new Date(ano + 1, mes - 1, dia);
  return Math.round((alvo - hoje) / DIA_MS);
}

/**
 * Retorna as próximas datas anuais (ordenadas pela proximidade) seguidas das datas mensais recorrentes.
 */
export function selecionarCalendario(itens, referencia = new Date(), { anuais = 2, mensais = 2 } = {}) {
  const proximasAnuais = itens
    .filter((i) => i.tipo === 'anual' && Number.isInteger(i.mes) && Number.isInteger(i.dia))
    .map((item) => ({ item, dias: diasAteProximaOcorrencia(item.mes, item.dia, referencia) }))
    .sort((a, b) => a.dias - b.dias)
    .slice(0, anuais)
    .map((x) => x.item);

  const recorrentes = itens.filter((i) => i.tipo === 'mensal').slice(0, mensais);
  return [...proximasAnuais, ...recorrentes];
}
