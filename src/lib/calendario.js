// Motor do Calendário do Bolso: feriados nacionais, 5º dia útil (CLT),
// depósito do FGTS (dia 20), janela do Bolsa Família e marcos anuais em lei.

export const NOMES_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

export const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const DIA_MS = 86400000;

/** Domingo de Páscoa no calendário gregoriano (algoritmo de Meeus/Jones/Butcher). */
export function pascoa(ano) {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31); // 3 ou 4
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(ano, mes - 1, dia));
}

const chaveData = (mes, dia) => `${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;

/** Feriados nacionais oficiais do Brasil para um ano (fixos + Sexta-Feira Santa). */
export function feriadosNacionais(ano) {
  const sextaSanta = new Date(pascoa(ano).getTime() - 2 * DIA_MS);
  const lista = [
    { mes: 1, dia: 1, nome: 'Confraternização Universal' },
    { mes: sextaSanta.getUTCMonth() + 1, dia: sextaSanta.getUTCDate(), nome: 'Sexta-Feira Santa' },
    { mes: 4, dia: 21, nome: 'Tiradentes' },
    { mes: 5, dia: 1, nome: 'Dia do Trabalho' },
    { mes: 9, dia: 7, nome: 'Independência do Brasil' },
    { mes: 10, dia: 12, nome: 'Nossa Senhora Aparecida' },
    { mes: 11, dia: 2, nome: 'Finados' },
    { mes: 11, dia: 15, nome: 'Proclamação da República' },
    { mes: 11, dia: 20, nome: 'Dia da Consciência Negra' },
    { mes: 12, dia: 25, nome: 'Natal' },
  ];
  return new Map(lista.map((f) => [chaveData(f.mes, f.dia), f.nome]));
}

export const diasNoMes = (ano, mes) => new Date(Date.UTC(ano, mes, 0)).getUTCDate();

/**
 * 5º dia útil do mês para pagamento de salário CLT (IN nº 01/1989 do MTE):
 * sábado conta como dia útil; domingos e feriados nacionais não contam.
 */
export function quintoDiaUtil(ano, mes) {
  const feriados = feriadosNacionais(ano);
  const total = diasNoMes(ano, mes);
  let uteis = 0;
  for (let dia = 1; dia <= total; dia++) {
    const dow = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
    if (dow !== 0 && !feriados.has(chaveData(mes, dia))) {
      uteis += 1;
      if (uteis === 5) return dia;
    }
  }
  return 5;
}

/**
 * Dia útil de depósito do FGTS (Lei 8.036/1990, art. 15, redação da Lei 14.438/2022):
 * até o dia 20; se cair em fim de semana ou feriado, antecipa para o dia útil anterior.
 */
export function diaDepositoFgts(ano, mes) {
  const feriados = feriadosNacionais(ano);
  for (let dia = 20; dia >= 1; dia--) {
    const dow = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
    if (dow !== 0 && dow !== 6 && !feriados.has(chaveData(mes, dia))) return dia;
  }
  return 20;
}

/**
 * Últimos 10 dias úteis bancários (segunda a sexta, sem feriados nacionais) do mês,
 * janela padrão do pagamento escalonado do Bolsa Família por final do NIS.
 * Em dezembro o calendário costuma encerrar antes do Natal.
 */
export function janelaBolsaFamilia(ano, mes) {
  const feriados = feriadosNacionais(ano);
  const limite = mes === 12 ? 23 : diasNoMes(ano, mes);
  const dias = [];
  for (let dia = limite; dia >= 1 && dias.length < 10; dia--) {
    const dow = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
    if (dow !== 0 && dow !== 6 && !feriados.has(chaveData(mes, dia))) {
      dias.push(dia);
    }
  }
  dias.reverse();
  return { inicio: dias[0], fim: dias[dias.length - 1], dias };
}

/** Catálogo canônico de eventos do Calendário do Bolso (com explicação completa e base legal). */
export const marcosAnuais = [
  {
    id: 'salario-minimo',
    tipo: 'anual',
    mes: 1,
    dia: 1,
    data: '01/01',
    titulo: 'Novo salário mínimo em vigor',
    categoria: 'Direitos',
    resumo: 'O reajuste anual do salário mínimo passa a valer em 1º de janeiro e corrige o piso CLT, o BPC e o piso do INSS.',
    detalhes: 'Quem trabalha de carteira assinada vê o novo valor no salário referente a janeiro (pago até o 5º dia útil de fevereiro). Benefícios ligados ao mínimo, como o BPC e o piso das aposentadorias, também acompanham o reajuste.',
    baseLegal: 'Constituição Federal, art. 7º, IV · Lei 14.663/2023',
    relacionado: { texto: 'Quanto fica o líquido do salário mínimo', caminho: 'seus-direitos/salario-minimo' },
  },
  {
    id: 'janeiro-contas',
    tipo: 'anual',
    mes: 1,
    dia: 15,
    data: 'Janeiro',
    titulo: 'IPTU, IPVA e material escolar',
    categoria: 'Casa',
    resumo: 'As primeiras cotas e descontos à vista de IPTU e IPVA vencem entre janeiro e fevereiro, junto com a volta às aulas.',
    detalhes: 'As datas exatas e descontos à vista são definidos por cada prefeitura (IPTU) e governo estadual (IPVA). Famílias de baixa renda podem verificar se têm direito à isenção do IPTU na prefeitura; na lista escolar, a escola não pode exigir itens de uso coletivo.',
    baseLegal: 'Lei 12.886/2013 (lista escolar) · Legislação estadual/municipal',
    relacionado: { texto: 'Como atravessar janeiro sem se enrolar', caminho: 'casa-e-familia/janeiro-no-bolso' },
  },
  {
    id: 'imposto-de-renda',
    tipo: 'anual',
    mes: 3,
    dia: 15,
    mesFim: 5,
    diaFim: 31,
    data: 'Mar a mai',
    titulo: 'Declaração anual do Imposto de Renda (IRPF)',
    categoria: 'Impostos',
    resumo: 'Prazo tradicional da Receita Federal para enviar a declaração anual referente aos rendimentos do ano anterior.',
    detalhes: 'Mesmo quem ganha até R$ 5 mil por mês e está isento no holerite precisa conferir as demais regras de obrigatoriedade do ano (bens, investimentos ou renda anual acima do limite). As datas exatas de abertura e encerramento são publicadas anualmente pela Receita Federal.',
    baseLegal: 'Lei 15.270/2025 · Instrução Normativa anual da Receita Federal',
    relacionado: { texto: 'O que muda no IR para quem ganha até R$ 5 mil', caminho: 'seus-direitos/imposto-de-renda-ate-5-mil' },
  },
  {
    id: 'decimo-primeira',
    tipo: 'anual',
    mes: 11,
    dia: 30,
    data: 'Até 30/11',
    titulo: '1ª parcela do 13º salário',
    categoria: 'Salário',
    resumo: 'Prazo legal para o empregador depositar a primeira metade do 13º salário, sem desconto de INSS nem IR.',
    detalhes: 'Corresponde à metade do salário bruto proporcional aos meses trabalhados no ano (mês com 15 dias ou mais conta como inteiro). Quem pediu adiantamento junto com as férias já recebeu esta parcela antes.',
    baseLegal: 'Lei 4.749/1965, art. 2º',
    relacionado: { texto: 'Calcular 1ª e 2ª parcela do 13º', caminho: 'ferramentas/calculadora-de-13-e-ferias' },
  },
  {
    id: 'decimo-segunda',
    tipo: 'anual',
    mes: 12,
    dia: 20,
    data: 'Até 20/12',
    titulo: '2ª parcela do 13º salário',
    categoria: 'Salário',
    resumo: 'Prazo final em lei para o pagamento da segunda parcela do 13º, já com o INSS descontado sobre o valor inteiro.',
    detalhes: 'A 2ª parcela costuma ser menor que a 1ª porque o INSS (e o IR, se houver) é calculado sobre o 13º completo e descontado de uma vez neste pagamento. Se o dia 20 cair em domingo ou feriado, o depósito deve ser antecipado.',
    baseLegal: 'Lei 4.749/1965, art. 1º · Lei 4.090/1962',
    relacionado: { texto: 'Calcular quanto cai na 2ª parcela do 13º', caminho: 'ferramentas/calculadora-de-13-e-ferias' },
  },
];

export const marcosMensais = [
  {
    id: 'salario-clt',
    tipo: 'mensal',
    data: '5º dia útil',
    titulo: 'Prazo legal do salário CLT',
    categoria: 'Salário',
    resumo: 'Data limite em lei para o empregador pagar o salário referente ao mês anterior.',
    detalhes: 'Na contagem do 5º dia útil para pagamento de salário, o sábado conta como dia útil; domingos e feriados nacionais não contam. Se o pagamento atrasar, guarde os extratos e procure o RH ou o sindicato.',
    baseLegal: 'CLT, art. 459, § 1º · IN MTE nº 01/1989',
    relacionado: { texto: 'Como conferir seu holerite linha por linha', caminho: 'seus-direitos/holerite' },
  },
  {
    id: 'fgts-deposito',
    tipo: 'mensal',
    data: 'Até dia 20',
    titulo: 'Depósito mensal do FGTS',
    categoria: 'Direitos',
    resumo: 'Prazo para a empresa depositar o equivalente a 8% do seu salário bruto na conta do FGTS.',
    detalhes: 'Esse valor não é descontado do seu salário: é uma obrigação paga pela empresa até o dia 20 (ou dia útil anterior). Vale conferir todo mês pelo aplicativo oficial do FGTS se os depósitos estão caindo em dia.',
    baseLegal: 'Lei 8.036/1990, art. 15 (redação da Lei 14.438/2022)',
    relacionado: { texto: 'Entender o FGTS no seu holerite', caminho: 'seus-direitos/holerite' },
  },
  {
    id: 'bolsa-familia',
    tipo: 'mensal',
    data: 'Fim do mês',
    titulo: 'Bolsa Família (últimos 10 dias úteis)',
    categoria: 'Benefícios',
    resumo: 'Pagamento mensal escalonado nos últimos 10 dias úteis bancários, conforme o último dígito do NIS (1 a 0).',
    detalhes: 'Cada dia útil libera o benefício para um final de NIS, começando pelo 1 e terminando no 0. Em dezembro, o calendário costuma ser antecipado para encerrar antes do Natal. Confirme a data exata do seu NIS no app Caixa Tem ou Bolsa Família.',
    baseLegal: 'Lei 14.601/2023 · Calendário mensal do MDS',
    relacionado: { texto: 'Quem tem direito ao Bolsa Família e CadÚnico', caminho: 'seus-direitos/beneficios-sociais' },
  },
];

export const todosMarcos = [...marcosAnuais, ...marcosMensais];

/** Gera todos os eventos concretos (com dias exatos) de um mês específico (mes: 1..12). */
export function eventosDoMes(ano, mes) {
  const feriados = feriadosNacionais(ano);
  const eventos = [];

  const diaSalario = quintoDiaUtil(ano, mes);
  const sal = marcosMensais.find((m) => m.id === 'salario-clt');
  eventos.push({
    ...sal,
    dia: diaSalario,
    dataExata: `${String(diaSalario).padStart(2, '0')}/${String(mes).padStart(2, '0')}`,
  });

  const diaFgts = diaDepositoFgts(ano, mes);
  const fgts = marcosMensais.find((m) => m.id === 'fgts-deposito');
  eventos.push({
    ...fgts,
    dia: diaFgts,
    dataExata: `${String(diaFgts).padStart(2, '0')}/${String(mes).padStart(2, '0')}`,
  });

  const bf = janelaBolsaFamilia(ano, mes);
  const bolsa = marcosMensais.find((m) => m.id === 'bolsa-familia');
  eventos.push({
    ...bolsa,
    dia: bf.inicio,
    diaFim: bf.fim,
    diasMarcados: bf.dias,
    dataExata: `${String(bf.inicio).padStart(2, '0')}/${String(mes).padStart(2, '0')} a ${String(bf.fim).padStart(2, '0')}/${String(mes).padStart(2, '0')}`,
  });

  for (const m of marcosAnuais) {
    if (m.mes === mes) {
      eventos.push({
        ...m,
        dia: m.dia,
        dataExata: m.data,
      });
    } else if (m.mesFim && mes > m.mes && mes <= m.mesFim) {
      eventos.push({
        ...m,
        dia: mes === m.mesFim ? m.diaFim : 1,
        dataExata: mes === m.mesFim ? `Até ${String(m.diaFim).padStart(2, '0')}/${String(mes).padStart(2, '0')}` : m.data,
      });
    }
  }

  for (const [chave, nome] of feriados.entries()) {
    const [mStr, dStr] = chave.split('-');
    if (Number(mStr) === mes) {
      const dia = Number(dStr);
      eventos.push({
        id: `feriado-${mes}-${dia}`,
        tipo: 'feriado',
        dia,
        data: `${dStr}/${mStr}`,
        dataExata: `${dStr}/${mStr}`,
        titulo: nome,
        categoria: 'Feriado',
        resumo: 'Feriado nacional: bancos não abrem e boletos com vencimento neste dia podem ser pagos no próximo dia útil sem juros.',
        detalhes: 'Feriados nacionais não contam como dia útil para o prazo do 5º dia útil do salário nem para compensação bancária.',
        baseLegal: 'Lei 662/1949 · Lei 6.802/1980 · Lei 14.759/2023',
      });
    }
  }

  eventos.sort((a, b) => a.dia - b.dia);
  return eventos;
}

/** Constrói a grade de células de um mês (domingo a sábado) com os eventos de cada dia. */
export function gradeDoMes(ano, mes) {
  const total = diasNoMes(ano, mes);
  const primeiroDiaSemana = new Date(Date.UTC(ano, mes - 1, 1)).getUTCDay();
  const eventos = eventosDoMes(ano, mes);

  const celulas = [];
  for (let i = 0; i < primeiroDiaSemana; i++) {
    celulas.push({ dia: null, eventos: [] });
  }
  for (let dia = 1; dia <= total; dia++) {
    const doDia = eventos.filter((e) => (e.diasMarcados ? e.diasMarcados.includes(dia) : e.dia === dia));
    celulas.push({ dia, eventos: doDia });
  }
  return { ano, mes, nomeMes: NOMES_MESES[mes - 1], celulas, eventos };
}

function diasAteProximaOcorrencia(mes, dia, referencia) {
  const ano = referencia.getFullYear();
  const hoje = new Date(ano, referencia.getMonth(), referencia.getDate());
  let alvo = new Date(ano, mes - 1, dia);
  if (alvo < hoje) alvo = new Date(ano + 1, mes - 1, dia);
  return Math.round((alvo - hoje) / DIA_MS);
}

/**
 * Seleciona os próximos itens para o resumo da página inicial:
 * 2 marcos anuais mais próximos + 2 recorrentes mensais.
 */
export function selecionarCalendario(itens, referencia = new Date(), { anuais = 2, mensais = 2 } = {}) {
  const proximasAnuais = itens
    .filter((i) => i.tipo === 'anual' && Number.isInteger(i.mes) && Number.isInteger(i.dia))
    .map((item) => ({ item, dias: diasAteProximaOcorrencia(item.mesFim ?? item.mes, item.diaFim ?? item.dia, referencia) }))
    .sort((a, b) => a.dias - b.dias)
    .slice(0, anuais)
    .map((x) => x.item);

  const recorrentes = itens.filter((i) => i.tipo === 'mensal').slice(0, mensais);
  return [...proximasAnuais, ...recorrentes];
}
