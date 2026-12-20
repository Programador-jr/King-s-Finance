// Checklist anti-golpe: perguntas de sim ou não e a leitura do resultado.
// Baseado nos sinais de alerta divulgados pelo Banco Central e pela Febraban.

export const PERGUNTAS = [
  { id: 'senha', texto: 'Pediram senha, código que chegou por SMS, token ou foto do seu documento com o rosto?', grave: true },
  { id: 'antecipado', texto: 'Pediram um Pix ou pagamento antecipado para liberar empréstimo, prêmio, emprego ou entrega?', grave: true },
  { id: 'central', texto: 'Disseram ser do banco e pediram para "testar", "estornar" ou "proteger" o seu Pix, ou para instalar um aplicativo?', grave: true },
  { id: 'beneficiario', texto: 'O nome de quem recebe o Pix (ou do beneficiário do boleto) é diferente da empresa ou da pessoa que cobrou?', grave: true },
  { id: 'parente', texto: 'Alguém de número desconhecido diz ser parente ou amigo que "trocou de número" e precisa de dinheiro?', grave: false },
  { id: 'urgencia', texto: 'A mensagem tem pressa: "só hoje", "sua conta será bloqueada", "última chance"?', grave: false },
  { id: 'link', texto: 'Tem link encurtado ou um site com endereço diferente do oficial?', grave: false },
  { id: 'oferta', texto: 'A oferta é boa demais: preço muito abaixo do normal ou prêmio de algo que você não participou?', grave: false },
  { id: 'segredo', texto: 'Pediram para não contar a ninguém ou para não falar com o banco?', grave: false },
];

export const RESULTADOS = {
  golpe: { tom: 'nao', rotulo: 'Muito provável que seja golpe', frase: 'Pare agora. Não pague, não clique e não passe nenhum código.' },
  atencao: { tom: 'aperto', rotulo: 'Atenção: há sinais de golpe', frase: 'Antes de fazer qualquer coisa, confirme por um canal oficial que você mesmo procurou.' },
  'sem-sinais': { tom: 'ok', rotulo: 'Nenhum sinal clássico de golpe', frase: 'Mesmo assim, confira pelo canal oficial antes de pagar ou passar dados.' },
};

/** respostas: { [id]: true } para cada "sim". */
export function avaliarGolpe(respostas) {
  const marcadas = PERGUNTAS.filter((p) => respostas[p.id]);
  const graves = marcadas.filter((p) => p.grave).length;
  const total = marcadas.length;
  const resultado = graves > 0 || total >= 3 ? 'golpe' : total > 0 ? 'atencao' : 'sem-sinais';
  return { resultado, total, graves };
}
