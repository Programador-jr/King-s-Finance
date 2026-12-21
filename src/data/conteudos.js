// Catálogo de tudo o que está publicado no site.
// Alimenta as páginas de editoria, o índice de ferramentas, o "Cabe no meu bolso?" e a busca.
// Ao publicar uma página nova, acrescente-a aqui.

export const editorias = [
  { slug: 'fechar-o-mes', nome: 'Fechar o Mês', icone: 'wallet', descricao: 'Orçamento com renda baixa, o que pagar primeiro e como atravessar o mês quando o dinheiro não dá para tudo.' },
  { slug: 'dividas-e-credito', nome: 'Dívidas e Crédito', icone: 'credit-card', descricao: 'Cartão, cheque especial, crediário, nome negativado e renegociação, sempre com a conta feita.' },
  { slug: 'compra-certa', nome: 'Compra Certa', icone: 'shopping-bag', descricao: 'À vista ou parcelado, juros escondidos no preço e os seus direitos de consumidor.' },
  { slug: 'seus-direitos', nome: 'Seus Direitos', icone: 'scale', descricao: 'Salário, 13º, rescisão, FGTS, seguro-desemprego e benefícios sociais, com a lei na mão.' },
  { slug: 'casa-e-familia', nome: 'Casa e Família', icone: 'house', descricao: 'Dinheiro da casa, filhos, datas de pressão e conversas sobre dinheiro em família.' },
  { slug: 'banco-e-seguranca', nome: 'Banco e Segurança', icone: 'shield-check', descricao: 'Pix, golpes, tarifas e o que fazer quando algo dá errado com o banco.' },
  { slug: 'ferramentas', nome: 'Ferramentas', icone: 'wrench', descricao: 'Calculadoras e checklists gratuitos. A conta é feita no seu aparelho e nada é salvo.' },
];

export const editoriaPorSlug = Object.fromEntries(editorias.map((e) => [e.slug, e]));

/**
 * tipo: 'artigo' | 'ferramenta' | 'cabe' | 'institucional'
 * editorias: a primeira é a principal (aparece no selo); as outras fazem a página aparecer em mais de uma editoria.
 */
export const conteudos = [
  {
    tipo: 'artigo', caminho: 'fechar-o-mes/o-que-pagar-primeiro', editorias: ['fechar-o-mes', 'dividas-e-credito', 'casa-e-familia'],
    formato: 'Resposta rápida', icone: 'wallet',
    titulo: 'Não fecho o mês: o que pagar primeiro quando não dá para pagar tudo',
    resumo: 'Uma ordem de prioridade para proteger a casa, a comida e o trabalho antes das dívidas.',
    palavras: 'orçamento prioridade aluguel luz água gás cartão empréstimo dívida falta dinheiro',
  },
  {
    tipo: 'artigo', caminho: 'dividas-e-credito/nome-negativado', editorias: ['dividas-e-credito'],
    formato: 'Passo a passo', icone: 'user-x',
    titulo: 'Nome negativado: como descobrir de graça o que você deve e para quem',
    resumo: 'Registrato do Banco Central e birôs de crédito, passo a passo, sem pagar nada.',
    palavras: 'nome sujo serasa spc boa vista registrato banco central dívida consulta',
  },
  {
    tipo: 'artigo', caminho: 'seus-direitos/salario-minimo', editorias: ['seus-direitos'],
    formato: 'Explicador', icone: 'scale',
    titulo: 'Salário mínimo de 2026: quanto fica o seu líquido',
    resumo: 'Os descontos do INSS e do vale-transporte e o que mais está ligado ao mínimo.',
    palavras: 'salário mínimo inss líquido holerite vale-transporte reajuste benefícios',
  },
  {
    tipo: 'artigo', caminho: 'seus-direitos/fui-demitido', editorias: ['seus-direitos'],
    formato: 'Checklist', icone: 'briefcase-business',
    titulo: 'Fui demitido(a): checklist da rescisão, FGTS e seguro-desemprego',
    resumo: 'Prazos, o que conferir no termo de rescisão e como pedir cada direito.',
    palavras: 'demissão demitido rescisão fgts multa 40 seguro-desemprego aviso prévio férias 13º',
  },
  {
    tipo: 'artigo', caminho: 'seus-direitos/beneficios-sociais', editorias: ['seus-direitos', 'casa-e-familia'],
    formato: 'Guia', icone: 'hand-coins',
    titulo: 'Tenho direito a benefício? CadÚnico, Bolsa Família, BPC e Tarifa Social',
    resumo: 'Quem pode pedir, por onde começar e onde conferir as regras oficiais.',
    palavras: 'benefício cadúnico cadastro único bolsa família bpc loas tarifa social luz cras',
  },
  {
    tipo: 'artigo', caminho: 'banco-e-seguranca/pix-para-golpista', editorias: ['banco-e-seguranca'],
    formato: 'Passo a passo', icone: 'shield-check',
    titulo: 'Fiz um Pix para golpista. E agora?',
    resumo: 'Como pedir a devolução pelo MED nas primeiras horas e onde registrar a ocorrência.',
    palavras: 'golpe pix med devolução golpista fraude boletim de ocorrência banco central',
  },
  {
    tipo: 'artigo', caminho: 'fechar-o-mes/salario-acabou', editorias: ['fechar-o-mes', 'casa-e-familia'],
    formato: 'Passo a passo', icone: 'wallet',
    titulo: 'Recebi o salário e já acabou: como dividir o dinheiro quando ele não dá para tudo',
    resumo: 'O que separar no dia do pagamento, como dividir a comida por semana e onde o dinheiro escapa.',
    palavras: 'salário acabou dinheiro some orçamento semana envelope organizar mês',
  },
  {
    tipo: 'artigo', caminho: 'dividas-e-credito/rotativo-do-cartao', editorias: ['dividas-e-credito'],
    formato: 'Explicador', icone: 'credit-card',
    titulo: 'Rotativo do cartão: por que é a dívida mais cara',
    resumo: 'Como o rotativo funciona, o limite de 100% dos juros e como sair dele.',
    palavras: 'rotativo cartão de crédito fatura mínimo juros parcelamento da fatura desenrola',
  },
  {
    tipo: 'artigo', caminho: 'dividas-e-credito/superendividamento', editorias: ['dividas-e-credito', 'seus-direitos'],
    formato: 'Guia', icone: 'scale',
    titulo: 'Superendividamento e mínimo existencial',
    resumo: 'Quem tem direito, quais dívidas entram e como renegociar todas de uma vez.',
    palavras: 'superendividamento mínimo existencial 600 repactuação procon defensoria lei 14.181',
  },
  {
    tipo: 'artigo', caminho: 'dividas-e-credito/consignado', editorias: ['dividas-e-credito'],
    formato: 'Explicador', icone: 'hand-coins',
    titulo: 'Consignado: quando ajuda e quando afunda',
    resumo: 'Margem consignável, juros menores e os riscos do desconto direto no salário.',
    palavras: 'consignado inss clt margem consignável empréstimo aposentado crédito do trabalhador',
  },
  {
    tipo: 'artigo', caminho: 'compra-certa/pix-parcelado', editorias: ['compra-certa', 'banco-e-seguranca'],
    formato: 'Explicador', icone: 'trending-up',
    titulo: 'Pix parcelado e "compre agora, pague depois": quanto custam',
    resumo: 'Parece Pix, mas é crédito. Como achar os juros e o que conferir antes de aceitar.',
    palavras: 'pix parcelado bnpl compre agora pague depois parcelamento crédito juros cet',
  },
  {
    tipo: 'artigo', caminho: 'seus-direitos/holerite', editorias: ['seus-direitos'],
    formato: 'Explicador', icone: 'receipt',
    titulo: 'Como entender o seu holerite linha por linha',
    resumo: 'Proventos, descontos, INSS, IRRF, FGTS e como conferir se a conta está certa.',
    palavras: 'holerite contracheque inss irrf fgts desconto salário base hora extra',
  },
  {
    tipo: 'artigo', caminho: 'seus-direitos/imposto-de-renda-ate-5-mil', editorias: ['seus-direitos'],
    formato: 'Explicador', icone: 'landmark',
    titulo: 'Ganho até R$ 5 mil: o que muda no meu Imposto de Renda',
    resumo: 'A isenção desde 2026, o desconto parcial até R$ 7.350 e a declaração.',
    palavras: 'imposto de renda ir isenção 5 mil irrf declaração receita 15.270',
  },
  {
    tipo: 'artigo', caminho: 'seus-direitos/tarifa-social', editorias: ['seus-direitos', 'casa-e-familia'],
    formato: 'Passo a passo', icone: 'house',
    titulo: 'Conta de luz grátis até 80 kWh: como pedir a Tarifa Social',
    resumo: 'Quem tem direito ao desconto na conta de luz e como pedir pelo CadÚnico.',
    palavras: 'tarifa social luz energia baixa renda cadúnico 80 kwh desconto conta de luz',
  },
  {
    tipo: 'artigo', caminho: 'casa-e-familia/janeiro-no-bolso', editorias: ['casa-e-familia', 'fechar-o-mes'],
    formato: 'Guia', icone: 'calendar-days',
    titulo: 'Janeiro no bolso: como atravessar o mês mais caro do ano',
    resumo: 'IPTU, IPVA, material escolar e uniforme: o que a escola não pode exigir e como planejar.',
    palavras: 'janeiro iptu ipva material escolar uniforme escola lista 13º planejamento',
  },
  {
    tipo: 'artigo', caminho: 'banco-e-seguranca/valores-a-receber', editorias: ['banco-e-seguranca'],
    formato: 'Passo a passo', icone: 'piggy-bank',
    titulo: 'Dinheiro esquecido: como consultar os Valores a Receber',
    resumo: 'O sistema gratuito do Banco Central para achar dinheiro parado em bancos.',
    palavras: 'valores a receber svr dinheiro esquecido banco central consulta cpf gov.br',
  },
  {
    tipo: 'artigo', caminho: 'banco-e-seguranca/falso-parente-falsa-central', editorias: ['banco-e-seguranca'],
    formato: 'Checklist', icone: 'siren',
    titulo: 'Golpe do falso parente e da falsa central: como reconhecer',
    resumo: 'Os sinais dos dois golpes mais comuns e como proteger a família.',
    palavras: 'golpe falso parente falsa central whatsapp troquei de número banco ligação senha',
  },
  {
    tipo: 'cabe', caminho: 'cabe-no-meu-bolso/geladeira-12-vezes', editorias: ['compra-certa', 'casa-e-familia'],
    formato: 'Cabe no meu bolso?', icone: 'wallet',
    titulo: 'A geladeira quebrou. Dá para comprar outra em 12 vezes ganhando um salário mínimo?',
    resumo: 'A conta da Joana: salário líquido, contas do mês, crediário e três caminhos.',
    palavras: 'geladeira crediário parcelado 13º compra grande salário mínimo',
  },
  {
    tipo: 'cabe', caminho: 'cabe-no-meu-bolso/consignado-para-quitar-cartao', editorias: ['dividas-e-credito'],
    formato: 'Cabe no meu bolso?', icone: 'wallet',
    titulo: 'Vale pegar consignado para quitar o cartão? A conta de quem ganha R$ 2.400',
    resumo: 'A conta do Carlos: rotativo que não acaba, consignado e parcelamento da fatura.',
    palavras: 'consignado quitar cartão rotativo trocar dívida parcelamento fatura',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/salario-liquido', editorias: ['ferramentas', 'seus-direitos'],
    formato: 'Ferramenta', icone: 'calculator',
    titulo: 'Salário líquido', resumo: 'Bruto menos descontos: INSS faixa por faixa e vale-transporte.',
    palavras: 'calculadora salário líquido bruto inss desconto holerite',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/divisor-do-salario', editorias: ['ferramentas', 'fechar-o-mes', 'casa-e-familia'],
    formato: 'Ferramenta', icone: 'wallet',
    titulo: 'Divisor do salário', resumo: 'Distribui o dinheiro pelas prioridades do mês e mostra o que fica descoberto.',
    palavras: 'orçamento divisor prioridades contas do mês planilha',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/a-vista-ou-parcelado', editorias: ['ferramentas', 'compra-certa'],
    formato: 'Ferramenta', icone: 'trending-up',
    titulo: 'À vista ou parcelado', resumo: 'Descobre os juros embutidos no parcelamento "sem juros".',
    palavras: 'juros embutidos parcelado sem juros à vista desconto crediário taxa',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/checklist-anti-golpe', editorias: ['ferramentas', 'banco-e-seguranca'],
    formato: 'Ferramenta', icone: 'list-checks',
    titulo: 'Checklist anti-golpe', resumo: 'Perguntas rápidas para saber se uma mensagem ou ligação é golpe.',
    palavras: 'golpe checklist falsa central falso parente boleto falso pix whatsapp',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/simulador-de-dividas', editorias: ['ferramentas', 'dividas-e-credito'],
    formato: 'Ferramenta', icone: 'credit-card',
    titulo: 'Simulador de dívidas', resumo: 'Quanto tempo e quanto de juros até quitar cada dívida, e por qual começar.',
    palavras: 'simulador dívidas quitar juros prazo cartão cheque especial empréstimo',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/calculadora-de-rescisao', editorias: ['ferramentas', 'seus-direitos'],
    formato: 'Ferramenta', icone: 'briefcase-business',
    titulo: 'Calculadora de rescisão', resumo: 'Saldo, aviso prévio, 13º, férias, multa do FGTS e o que dá para sacar.',
    palavras: 'rescisão demissão aviso prévio fgts multa 40 acordo justa causa calculadora',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/calculadora-de-ferias', editorias: ['ferramentas', 'seus-direitos'],
    formato: 'Ferramenta', icone: 'sun',
    titulo: 'Calculadora de férias', resumo: 'Férias com 1/3, venda de dias, adicionais, adiantamento do 13º e INSS.',
    palavras: 'férias terço abono vender férias adiantamento 13º horas extras inss clt calculadora',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/calculadora-de-13-e-ferias', editorias: ['ferramentas', 'seus-direitos'],
    formato: 'Ferramenta', icone: 'calendar-days',
    titulo: 'Calculadora de 13º e férias', resumo: '1ª e 2ª parcela do 13º e férias com 1/3, já com o INSS.',
    palavras: '13º décimo terceiro férias terço abono vender férias inss calculadora',
  },
  {
    tipo: 'ferramenta', caminho: 'ferramentas/planilha-do-mes', editorias: ['ferramentas', 'fechar-o-mes'],
    formato: 'Ferramenta', icone: 'printer',
    titulo: 'Planilha do mês para imprimir', resumo: 'Conta do mês e lista de dívidas para preencher à mão.',
    palavras: 'planilha imprimir orçamento folha papel pdf dívidas controle',
  },
  {
    tipo: 'institucional', caminho: 'calendario', editorias: ['seus-direitos', 'fechar-o-mes'], formato: 'Calendário', icone: 'calendar-days',
    titulo: 'Calendário do bolso', resumo: '5º dia útil do salário, FGTS, Bolsa Família, 13º, IR e feriados nacionais mês a mês.',
    palavras: 'calendário 5º dia útil salário fgts bolsa família 13º décimo terceiro feriados irpf datas',
  },
  {
    tipo: 'institucional', caminho: 'glossario', editorias: [], formato: 'Glossário', icone: 'book-a',
    titulo: 'Glossário', resumo: 'As palavras do mundo do dinheiro, explicadas em uma ou duas frases.',
    palavras: 'glossário termos o que é significado',
  },
  {
    tipo: 'institucional', caminho: 'sobre', editorias: [], formato: 'Institucional', icone: 'info',
    titulo: "Sobre a King's Finance", resumo: 'Princípios editoriais, independência e correções.',
    palavras: 'sobre princípios editoriais correções independência redação contato',
  },
];

export const doTipo = (tipo) => conteudos.filter((c) => c.tipo === tipo);
export const daEditoria = (slug) => conteudos.filter((c) => c.editorias.includes(slug));
