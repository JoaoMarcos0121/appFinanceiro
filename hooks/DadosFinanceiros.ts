import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { buscarDadosFinanceiros } from '../api/hgbrasil';
import { DadosFinanceiros } from '../types';

export const usarDadosFinanceiros = () => {
  const [dados, setDados] = useState<DadosFinanceiros | null>(null);
  const [carregando, setCarregando] = useState(true);

  const carregarDados = async () => {
    try {
      setCarregando(true);
      const dadosRecebidos = await buscarDadosFinanceiros();
      setDados(dadosRecebidos);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível carregar os dados financeiros.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  return { dados, carregando, recarregar: carregarDados };
};
