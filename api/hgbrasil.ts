import axios from 'axios';
import env from '../config/env';
import { DadosFinanceiros } from '../types';

const api = axios.create({
  baseURL: 'https://api.hgbrasil.com/',
});

export const buscarDadosFinanceiros = async (): Promise<DadosFinanceiros | null> => {
  try {
    if (!env.hgBrasilApiKey) {
      throw new Error('Chave de API não encontrada.');
    }

    const resultado = await api.get(`finance?key=${env.hgBrasilApiKey}`);
    const data = resultado.data.results;

    // Transformar os dados da API para o formato esperado
    const dadosTransformados: DadosFinanceiros = {
      moedas: {
        USD: {
          compra: data.currencies.USD.buy,
          venda: data.currencies.USD.sell,
          nome: data.currencies.USD.name || 'Dólar Americano',
          variacao: data.currencies.USD.variation
        },
        EUR: {
          compra: data.currencies.EUR.buy,
          venda: data.currencies.EUR.sell,
          nome: data.currencies.EUR.name || 'Euro',
          variacao: data.currencies.EUR.variation
        },
      },
      taxas: data.taxes.map((taxa: any) => ({
        data: taxa.date,
        cdi: taxa.cdi,
        selic: taxa.selic,
        fatorDiario: taxa.daily_factor,
        selicDiaria: taxa.selic_daily,
        cdiDiaria: taxa.cdi_daily
      })),
    };

    return dadosTransformados;

  } catch (error) {
    console.warn('Erro ao buscar dados da API', error);
    
    return {
      moedas: {
        USD: { 
          compra: 5.25, 
          venda: 5.26, 
          nome: 'Dólar Americano',
          variacao: 0.0
        },
        EUR: { 
          compra: 5.85, 
          venda: 5.86, 
          nome: 'Euro',
          variacao: 0.0
        },
      },
      taxas: [{
        data: new Date().toISOString().split('T')[0],
        cdi: 10.65,
        selic: 10.5,
        fatorDiario: 0.0,
        selicDiaria: 10.4,
        cdiDiaria: 10.6
      }],
      }
    };
  };