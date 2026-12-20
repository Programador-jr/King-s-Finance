// 13º salário e férias de empregado CLT, com o INSS descontado faixa por faixa.
// Acima do limite de isenção do Imposto de Renda a conta fica incompleta: `irCalculado` volta false.
import { centavos } from './centavos.js';
import { calcularInss, calcularSalarioLiquido } from './salario.js';

const DIA_MS = 86400000;
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

function lerDataUtc(texto) {
  if (!texto) return null;
  const [a, m, d] = String(texto).split('-').map(Number);
  if (!a || !m || !d) return null;
  const data = new Date(Date.UTC(a, m - 1, d));
  if (data.getUTCFullYear() !== a || data.getUTCMonth() !== m - 1 || data.getUTCDate() !== d) return null;
  return data;
}

const somarDiasUtc = (data, n) => new Date(data.getTime() + n * DIA_MS);
const diasNoMesUtc = (ano, mesZero) => new Date(Date.UTC(ano, mesZero + 1, 0)).getUTCDate();
const formatarDataBr = (data) =>
  `${String(data.getUTCDate()).padStart(2, '0')}/${String(data.getUTCMonth() + 1).padStart(2, '0')}/${data.getUTCFullYear()}`;
const nomeMesAno = (ano, mesZero) => `${MESES[mesZero]}/${ano}`;

/**
 * 13º salário: 1/12 do salário por mês trabalhado no ano.
 * 1ª parcela (até 30/11): metade, sem desconto. 2ª parcela (até 20/12): o resto, menos o INSS sobre o 13º inteiro.
 */
export function calcularDecimoTerceiro({ salario, meses = 12, regras }) {
  const m = Math.min(12, Math.max(0, Math.round(meses)));
  const bruto = centavos((salario * m) / 12);
  const primeira = centavos(bruto / 2);
  const inss = calcularInss(bruto, regras.inss.faixas).total;
  const irCalculado = bruto <= regras.impostoDeRenda.limiteIsencaoMensal;
  const segunda = centavos(bruto - primeira - inss);
  return { meses: m, bruto, primeira, inss, segunda, liquido: centavos(primeira + segunda), irCalculado };
}

/**
 * Férias: salário proporcional aos dias + 1/3 constitucional, com INSS sobre os dois.
 * mediaAdicionais: média mensal de horas extras e adicionais habituais.
 * venderDias: abono pecuniário (até 10 dias, CLT art. 143). O abono e o seu 1/3 não têm INSS.
 * adiantarDecimo: adiantamento da 1ª parcela do 13º junto com as férias (Lei 4.749/1965, sem INSS).
 */
export function calcularFerias({ salario, mediaAdicionais = 0, dias = 30, venderDias = 0, adiantarDecimo = false, regras }) {
  const baseRemuneracao = Math.max(0, salario) + Math.max(0, mediaAdicionais);
  const vendidos = Math.min(10, Math.max(0, Math.round(venderDias)));
  const descanso = Math.min(30 - vendidos, Math.max(0, Math.round(dias)));
  const diaria = baseRemuneracao / 30;
  const ferias = centavos(diaria * descanso);
  const terco = centavos(ferias / 3);
  const abono = centavos(diaria * vendidos);
  const tercoAbono = centavos(abono / 3);
  const adiantamento13 = adiantarDecimo ? centavos(baseRemuneracao / 2) : 0;
  const baseInss = centavos(ferias + terco);
  const inss = calcularInss(baseInss, regras.inss.faixas).total;
  const bruto = centavos(ferias + terco + abono + tercoAbono + adiantamento13);
  const irCalculado = baseInss <= regras.impostoDeRenda.limiteIsencaoMensal;
  return {
    dias: descanso,
    vendidos,
    ferias,
    terco,
    abono,
    tercoAbono,
    adiantamento13,
    inss,
    bruto,
    liquido: centavos(bruto - inss),
    irCalculado,
  };
}

/**
 * Planejamento completo das férias: recibo, direito pelo tempo de casa, datas de pagamento/retorno,
 * impacto nos salários do mês de saída e do mês seguinte, e aviso de fechamento da folha.
 */
export function planejarFerias({
  salario,
  mediaAdicionais = 0,
  mesesTrabalho = 12,
  dias = 30,
  venderDias = 0,
  adiantarDecimo = false,
  dataInicio = '',
  diaFechamento = 0,
  regras,
}) {
  const recibo = calcularFerias({ salario, mediaAdicionais, dias, venderDias, adiantarDecimo, regras });
  const baseRemuneracao = Math.max(0, salario) + Math.max(0, mediaAdicionais);
  const salarioMesAnterior = calcularSalarioLiquido({ bruto: baseRemuneracao, usaValeTransporte: false, regras });

  const meses = Math.max(0, Math.round(mesesTrabalho || 0));
  const periodoCompleto = meses >= 12;
  const mesesFaltando = periodoCompleto ? 0 : 12 - meses;
  const diasProporcionais = periodoCompleto ? 30 : Math.floor((meses / 12) * 30);

  const fechamento = Math.round(diaFechamento || 0);
  const temFechamento = fechamento >= 1 && fechamento <= 31;

  const inicio = lerDataUtc(dataInicio);
  let cronograma = null;

  if (inicio && recibo.dias > 0) {
    const pagamento = somarDiasUtc(inicio, -2);
    const ultimoDia = somarDiasUtc(inicio, recibo.dias - 1);
    const retorno = somarDiasUtc(inicio, recibo.dias);

    const ano1 = inicio.getUTCFullYear();
    const mes1 = inicio.getUTCMonth();
    const totalDiasMes1 = diasNoMesUtc(ano1, mes1);
    const diasRestantesMes1 = totalDiasMes1 - inicio.getUTCDate() + 1;
    const diasFeriasMes1 = Math.min(recibo.dias, diasRestantesMes1);
    const diasTrabalhadosMes1 = Math.max(0, totalDiasMes1 - diasFeriasMes1);
    const saldoMes1Bruto = diasTrabalhadosMes1 === 0 ? 0 : centavos((baseRemuneracao * diasTrabalhadosMes1) / totalDiasMes1);

    const mesesImpactados = [
      {
        rotulo: nomeMesAno(ano1, mes1),
        diasFerias: diasFeriasMes1,
        diasTrabalhados: diasTrabalhadosMes1,
        totalDiasMes: totalDiasMes1,
        saldoBruto: saldoMes1Bruto,
      },
    ];

    const diasFeriasMes2 = recibo.dias - diasFeriasMes1;
    if (diasFeriasMes2 > 0) {
      const prox = new Date(Date.UTC(ano1, mes1 + 1, 1));
      const ano2 = prox.getUTCFullYear();
      const mes2 = prox.getUTCMonth();
      const totalDiasMes2 = diasNoMesUtc(ano2, mes2);
      const diasTrabalhadosMes2 = Math.max(0, totalDiasMes2 - diasFeriasMes2);
      const saldoMes2Bruto = diasTrabalhadosMes2 === 0 ? 0 : centavos((baseRemuneracao * diasTrabalhadosMes2) / totalDiasMes2);
      mesesImpactados.push({
        rotulo: nomeMesAno(ano2, mes2),
        diasFerias: diasFeriasMes2,
        diasTrabalhados: diasTrabalhadosMes2,
        totalDiasMes: totalDiasMes2,
        saldoBruto: saldoMes2Bruto,
      });
    }

    const inicioPertoDoPagamento = inicio.getUTCDate() <= 10;
    const inicioAposFechamento = temFechamento && inicio.getUTCDate() > fechamento;

    cronograma = {
      dataInicioBr: formatarDataBr(inicio),
      dataPagamentoBr: formatarDataBr(pagamento),
      dataFimBr: formatarDataBr(ultimoDia),
      dataRetornoBr: formatarDataBr(retorno),
      mesesImpactados,
      inicioPertoDoPagamento,
      inicioAposFechamento,
      diaFechamento: temFechamento ? fechamento : null,
    };
  }

  return {
    ...recibo,
    baseRemuneracao: centavos(baseRemuneracao),
    salarioMesAnteriorLiquido: salarioMesAnterior.liquido,
    mesesTrabalho: meses,
    periodoCompleto,
    mesesFaltando,
    diasProporcionais,
    diaFechamento: temFechamento ? fechamento : null,
    cronograma,
  };
}
