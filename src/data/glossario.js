// Glossário da King's Finance. Definições curtas, em linguagem simples.
// "caminho" aponta para uma página do site; "economy" marca termos macroeconômicos explicados na King's Economy.

export const termos = [
  { termo: '13º salário', definicao: 'Salário extra pago a quem trabalha com carteira assinada, em duas parcelas: a primeira até 30 de novembro e a segunda até 20 de dezembro. Quem trabalhou parte do ano recebe proporcional.' },
  { termo: 'Aviso prévio', definicao: 'Comunicado de que o contrato de trabalho vai acabar. São 30 dias, mais 3 por ano completo na empresa, até 90 dias. Pode ser trabalhado ou pago (indenizado).', caminho: 'seus-direitos/fui-demitido' },
  { termo: 'BPC', definicao: 'Benefício de Prestação Continuada. Paga um salário mínimo por mês a pessoas idosas de 65 anos ou mais e a pessoas com deficiência de baixa renda. Não exige contribuição ao INSS.', caminho: 'seus-direitos/beneficios-sociais' },
  { termo: 'CadÚnico', definicao: 'Cadastro Único do governo para famílias de baixa renda. É a porta de entrada para Bolsa Família, Tarifa Social e outros benefícios. A inscrição é gratuita, no CRAS.', caminho: 'seus-direitos/beneficios-sociais' },
  { termo: 'CET (Custo Efetivo Total)', definicao: 'Quanto um empréstimo ou financiamento custa de verdade, somando juros, tarifas, seguros e impostos. É o número certo para comparar duas ofertas de crédito.' },
  { termo: 'Cheque especial', definicao: 'Limite que o banco deixa você usar quando o saldo da conta acaba. É uma das formas de crédito mais caras: use só por poucos dias, se não houver outra saída.' },
  { termo: 'FGTS', definicao: 'Fundo de Garantia do Tempo de Serviço. Todo mês a empresa deposita 8% do salário numa conta em seu nome na Caixa. Pode ser sacado na demissão sem justa causa, na compra da casa própria e em outros casos.', caminho: 'seus-direitos/fui-demitido' },
  { termo: 'INSS', definicao: 'Instituto Nacional do Seguro Social. O desconto do INSS no salário garante aposentadoria, auxílio-doença, salário-maternidade e pensão. A alíquota é progressiva, por faixas.', caminho: 'ferramentas/salario-liquido' },
  { termo: 'Inflação', definicao: 'Aumento geral dos preços. Com inflação alta, o mesmo salário compra menos coisas no mercado.', economy: true },
  { termo: 'Juros embutidos', definicao: 'Juros escondidos no preço de uma compra parcelada "sem juros". Aparecem quando o total das parcelas é maior que o preço à vista.', caminho: 'ferramentas/a-vista-ou-parcelado' },
  { termo: 'MED', definicao: 'Mecanismo Especial de Devolução do Pix. Permite pedir ao banco a devolução de um Pix feito por causa de golpe ou fraude, em até 80 dias.', caminho: 'banco-e-seguranca/pix-para-golpista' },
  { termo: 'Mínimo existencial', definicao: 'Parte da renda que deve ser preservada para as despesas básicas quando a pessoa superendividada renegocia as dívidas. Hoje é de R$ 600 por mês.', caminho: 'fechar-o-mes/o-que-pagar-primeiro' },
  { termo: 'Negativação', definicao: 'Inclusão do seu nome num cadastro de inadimplentes (Serasa, SPC, Boa Vista) por uma dívida atrasada. Você deve ser avisado por escrito antes, e o registro dura no máximo 5 anos.', caminho: 'dividas-e-credito/nome-negativado' },
  { termo: 'Registrato', definicao: 'Serviço gratuito do Banco Central que mostra as suas dívidas com bancos e financeiras, as suas contas e as chaves Pix em seu nome.', caminho: 'dividas-e-credito/nome-negativado' },
  { termo: 'Rotativo do cartão', definicao: 'O que acontece quando você paga menos que o total da fatura: o resto vira dívida com juros altíssimos. Por lei, juros e encargos não podem passar de 100% da dívida.' },
  { termo: 'Salário bruto', definicao: 'O salário que está na carteira de trabalho, antes dos descontos.', caminho: 'ferramentas/salario-liquido' },
  { termo: 'Salário líquido', definicao: 'O que cai na sua conta: o salário bruto menos INSS, vale-transporte, Imposto de Renda (quando houver) e outros descontos.', caminho: 'ferramentas/salario-liquido' },
  { termo: 'Selic', definicao: 'A taxa básica de juros da economia, definida pelo Banco Central. Quando ela sobe, empréstimos, crediário e cartão ficam mais caros.', economy: true },
  { termo: 'Seguro-desemprego', definicao: 'Benefício pago por 3 a 5 meses a quem foi demitido sem justa causa e cumpre o tempo mínimo de trabalho. Deve ser pedido entre o 7º e o 120º dia após a demissão.', caminho: 'seus-direitos/fui-demitido' },
  { termo: 'Superendividamento', definicao: 'Situação de quem não consegue pagar as dívidas de consumo sem comprometer o básico para viver. A Lei 14.181/2021 permite renegociar todas as dívidas de uma vez.', caminho: 'fechar-o-mes/o-que-pagar-primeiro' },
  { termo: 'Tarifa Social de Energia', definicao: 'Desconto na conta de luz para famílias de baixa renda inscritas no CadÚnico ou com alguém recebendo o BPC.', caminho: 'seus-direitos/beneficios-sociais' },
  { termo: 'Vale-transporte', definicao: 'Benefício para o deslocamento entre a casa e o trabalho. A empresa pode descontar até 6% do salário-base de quem usa; o que passar disso ela paga.', caminho: 'ferramentas/salario-liquido' },
];

/** "Cheque especial" -> "cheque-especial" (âncora da página do glossário). */
export const ancora = (termo) =>
  termo.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
