// Juros embutidos em compras parceladas.

/** Total pago no parcelamento. */
export const totalParcelado = (parcela, numeroDeParcelas) => parcela * numeroDeParcelas;

/**
 * Taxa mensal que iguala o preço à vista às parcelas.
 * Por padrão a primeira parcela vence um mês após a compra; com primeiraNoAto, ela é paga na hora (1 + n-1).
 * Resolve por bisseção. Retorna 0 quando o parcelado não custa mais que o à vista.
 */
export function taxaMensalEmbutida(precoAVista, parcela, numeroDeParcelas, { primeiraNoAto = false } = {}) {
  if (parcela * numeroDeParcelas <= precoAVista) return 0;
  const anuidade = (taxa, n) => (n === 0 ? 0 : (parcela * (1 - (1 + taxa) ** -n)) / taxa);
  const valorPresente = primeiraNoAto
    ? (taxa) => parcela + anuidade(taxa, numeroDeParcelas - 1)
    : (taxa) => anuidade(taxa, numeroDeParcelas);
  let baixo = 1e-9;
  let alto = 1;
  for (let i = 0; i < 200; i += 1) {
    const meio = (baixo + alto) / 2;
    if (valorPresente(meio) > precoAVista) baixo = meio;
    else alto = meio;
  }
  return (baixo + alto) / 2;
}

/** Converte taxa mensal em anual equivalente. */
export const taxaAnualEquivalente = (taxaMensal) => (1 + taxaMensal) ** 12 - 1;
