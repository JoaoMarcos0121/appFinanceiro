import React, { useState } from 'react';
import { View, Alert, Image } from 'react-native';
import Calculadora from '../../components/Calculadora';
import CampoFormulario from '../../components/CampoFormulario';
import BotaoPrimario from '../../components/BotaoPrimario';
import ExibirResultado from '../../components/ExibirResultado';
import { calcularParcelaFinanciamento } from '../../services/CalculadoraFinanceira';
import { formatarMoeda } from '../../utils/formatar';
import estilos from './styles';

const TelaFinanciamento: React.FC = () => {
  const [valorTotal, setValorTotal] = useState('');
  const [numeroParcelas, setNumeroParcelas] = useState('');
  const [taxaAnual, setTaxaAnual] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);

  const calcular = () => {
    const valorConvertido = parseFloat(valorTotal.replace(',', '.'));
    const parcelasConvertidas = parseInt(numeroParcelas);
    const taxaConvertida = parseFloat(taxaAnual.replace(',', '.'));

    if (isNaN(valorConvertido) || isNaN(parcelasConvertidas) || isNaN(taxaConvertida)) {
      Alert.alert('Erro', 'Preencha todos os campos com valores válidos.');
      return;
    }

    const valorParcela = calcularParcelaFinanciamento(valorConvertido, parcelasConvertidas, taxaConvertida);
    setResultado(valorParcela);
  };

  const limpar = () => {
    setValorTotal('');
    setNumeroParcelas('');
    setTaxaAnual('');
    setResultado(null);
  };

  const valorConvertido = parseFloat(valorTotal.replace(',', '.') || '0');
  const parcelasConvertidas = parseInt(numeroParcelas || '0');
  const totalPago = (resultado || 0) * parcelasConvertidas;

  return (
    <Calculadora
      titulo="Financiamento"
      subtitulo="Calcule o valor da parcela mensal do seu financiamento"
    >
      <View style={estilos.containerLogo}>
        <Image
          style={estilos.logoImagem}
          source={require("../../assets/logotipo/logoFinanciamento.png")}
        />
      </View>
      
      <CampoFormulario
        rotulo="Valor do Bem (R$)"
        value={valorTotal}
        onChangeText={setValorTotal}
        placeholder="Ex: 200.000"
      />
      
      <CampoFormulario
        rotulo="Número de Parcelas"
        value={numeroParcelas}
        onChangeText={setNumeroParcelas}
        placeholder="Ex: 360"
      />
      
      <CampoFormulario
        rotulo="Taxa ao Ano (%)"
        value={taxaAnual}
        onChangeText={setTaxaAnual}
        placeholder="Ex: 12"
      />

      <View style={estilos.containerBotoes}>
        <BotaoPrimario titulo="Calcular" onPress={calcular} cor="#10B981" />
        <BotaoPrimario titulo="Limpar" onPress={limpar} cor="#6B7280" />
      </View>

      {resultado !== null && (
        <ExibirResultado
          titulo="Valor da Parcela"
          valor={formatarMoeda(resultado)}
          detalhes={[
            { rotulo: 'Total a Pagar', valor: formatarMoeda(totalPago) },
            { rotulo: 'Total de Juros', valor: formatarMoeda(totalPago - valorConvertido) },
          ]}
          corTema="#DC2626"
          corFundo="#FEF2F2"
        />
      )}
    </Calculadora>
  );
};

export default TelaFinanciamento;