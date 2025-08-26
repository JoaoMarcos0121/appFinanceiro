import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type ListaParametrosNavegacao = {
  Home: undefined;
  Investimento: undefined;
  Financiamento: undefined;
};

export type PropriedadeNavegacaoHome = NativeStackNavigationProp<ListaParametrosNavegacao, 'Home'>;

export interface DadosFinanceiros {
  currience?: {
    USD?: { compra: number; venda: number; nome: string };
    EUR?: { compra: number; venda: number; nome: string };
  };
  taxes?: Array<{
    data: string;
    cdi: number;
    selic: number;
  }>;
}

export interface Moeda {
  compra: number;
  venda: number | null;
  nome: string;
  variacao?: number;
}

export interface Taxa {
  data: string;
  cdi: number;
  selic: number;
  fatorDiario?: number;
  selicDiaria?: number;
  cdiDiaria?: number;
}

export interface DadosFinanceiros {
  moedas: {
    USD: Moeda;
    EUR: Moeda;
    [key: string]: Moeda;
  };
  taxas: Taxa[];
}