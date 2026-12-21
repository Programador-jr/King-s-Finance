// Conteúdo da página inicial.
import { regrasVigentes as regras } from './regras/2026.js';
import { todosMarcos } from '../lib/calendario.js';

const minimo = regras.salarioMinimo.valor.toLocaleString('pt-BR', { minimumFractionDigits: 0 });

export const situacoes = [
  { texto: 'Não fecho o mês', icone: 'wallet', caminho: 'fechar-o-mes/o-que-pagar-primeiro' },
  { texto: 'Meu nome está sujo', icone: 'user-x', caminho: 'dividas-e-credito/nome-negativado' },
  { texto: 'Fui demitido(a)', icone: 'briefcase-business', caminho: 'seus-direitos/fui-demitido' },
  { texto: 'Caí num golpe', icone: 'triangle-alert', caminho: 'banco-e-seguranca/pix-para-golpista' },
  { texto: 'Tenho direito a benefício?', icone: 'hand-coins', caminho: 'seus-direitos/beneficios-sociais' },
  { texto: 'Compra grande', icone: 'shopping-bag', caminho: 'cabe-no-meu-bolso/geladeira-12-vezes' },
];

export const paraResolver = [
  { editoria: 'Seus Direitos', icone: 'scale', titulo: `Mínimo de R$ ${minimo}: quanto fica o seu líquido`, resumo: 'Descontos, benefícios ligados ao mínimo e quando entra em vigor.', caminho: 'seus-direitos/salario-minimo' },
  { editoria: 'Dívidas e Crédito', icone: 'credit-card', titulo: 'Registrato: veja de graça o que você deve', resumo: 'Passo a passo no site do Banco Central.', caminho: 'dividas-e-credito/nome-negativado' },
  { editoria: 'Compra Certa', icone: 'shopping-bag', titulo: 'À vista ou parcelado "sem juros"?', resumo: 'Como achar os juros escondidos no preço.', caminho: 'ferramentas/a-vista-ou-parcelado' },
  { editoria: 'Banco e Segurança', icone: 'shield-check', titulo: 'Fiz um Pix para golpista. E agora?', resumo: 'Como pedir a devolução pelo MED nas primeiras horas.', caminho: 'banco-e-seguranca/pix-para-golpista' },
];

export const ferramentas = [
  { titulo: 'Salário líquido', resumo: 'Bruto menos descontos', icone: 'calculator', caminho: 'ferramentas/salario-liquido' },
  { titulo: 'Divisor do salário', resumo: 'Prioridades do mês', icone: 'wallet', caminho: 'ferramentas/divisor-do-salario' },
  { titulo: 'À vista ou parcelado', resumo: 'Juros embutidos', icone: 'trending-up', caminho: 'ferramentas/a-vista-ou-parcelado' },
  { titulo: 'Checklist anti-golpe', resumo: 'É golpe ou não?', icone: 'shield-check', caminho: 'ferramentas/checklist-anti-golpe' },
  { titulo: 'Simulador de dívidas', resumo: 'Quando cada dívida acaba', icone: 'credit-card', caminho: 'ferramentas/simulador-de-dividas' },
  { titulo: 'Rescisão', resumo: 'O que recebo ao sair', icone: 'briefcase-business', caminho: 'ferramentas/calculadora-de-rescisao' },
  { titulo: 'Férias', resumo: '1/3, abono e 13º com INSS', icone: 'sun', caminho: 'ferramentas/calculadora-de-ferias' },
  { titulo: '13º e férias', resumo: 'Parcelas com INSS', icone: 'calendar-days', caminho: 'ferramentas/calculadora-de-13-e-ferias' },
  { titulo: 'Planilha do mês', resumo: 'Para imprimir', icone: 'printer', caminho: 'ferramentas/planilha-do-mes' },
];

export const calendario = todosMarcos.map((m) => ({
  id: m.id,
  tipo: m.tipo,
  mes: m.mes,
  dia: m.dia,
  mesFim: m.mesFim,
  diaFim: m.diaFim,
  data: m.data,
  texto: m.titulo,
  caminho: `calendario#${m.id}`,
}));

export const alertas = [
  { tipo: 'golpe', rotulo: 'Golpe', texto: 'falsa central pede para "testar o Pix".', caminho: 'banco-e-seguranca/falso-parente-falsa-central' },
  { tipo: 'regra', rotulo: 'Regra mudou', texto: 'IR isento até R$ 5 mil.', caminho: 'seus-direitos/imposto-de-renda-ate-5-mil' },
];

export const ajudaGratis = [
  { nome: 'Procon', href: 'https://www.gov.br/mj/pt-br/assuntos/sua-protecao/defesa-do-consumidor' },
  { nome: 'Defensoria Pública', href: 'https://www.dpu.def.br' },
  { nome: 'consumidor.gov.br', href: 'https://www.consumidor.gov.br' },
  { nome: 'Registrato (Banco Central)', href: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato' },
  { nome: 'CRAS e CadÚnico', href: 'https://cadunico.dataprev.gov.br/' },
];
