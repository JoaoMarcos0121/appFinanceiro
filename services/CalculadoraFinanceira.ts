export const calcularInvestimento = (
  valorInicial: number,
  aporteMensal: number,
  periodoMeses: number,
  taxaAnual: number
): number => {
  const taxaMensal = Math.pow(1 + taxaAnual / 100, 1 / 12) - 1;
  let montante = valorInicial;

  for (let mes = 0; mes < periodoMeses; mes++) {
    montante = montante * (1 + taxaMensal) + aporteMensal;
  }

  return montante;
};

export const calcularParcelaFinanciamento = (
  valorTotal: number,
  numeroParcelas: number,
  taxaAnual: number
): number => {
  const taxaMensal = Math.pow(1 + taxaAnual / 100, 1 / 12) - 1;

  if (taxaMensal === 0) {
    return valorTotal / numeroParcelas;
  }

  const fatorJuros = Math.pow(1 + taxaMensal, numeroParcelas);
  const valorParcela = valorTotal * ((taxaMensal * fatorJuros) / (fatorJuros - 1));

  return valorParcela;
};
