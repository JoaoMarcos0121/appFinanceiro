import React, { useState } from 'react';
import { View, Alert, Image } from 'react-native';
import Calculadora from '../../components/Calculadora';
import CampoFormulario from '../../components/CampoFormulario';
import BotaoPrimario from '../../components/BotaoPrimario';
import ExibirResultado from '../../components/ExibirResultado';
import { calcularInvestimento } from '../../services/CalculadoraFinanceira';
import { formatarMoeda } from '../../utils/formatar';
import estilos from './styles';

const TelaInvestimento: React.FC = () => {
  const [valorInicial, setValorInicial] = useState('');
  const [aporteMensal, setAporteMensal] = useState('');
  const [periodoMeses, setPeriodoMeses] = useState('');
  const [taxaAnual, setTaxaAnual] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);

  const calcular = () => {
    const valorInicialConvertido = parseFloat(valorInicial.replace(',', '.'));
    const aporteConvertido = parseFloat(aporteMensal.replace(',', '.'));
    const periodoConvertido = parseInt(periodoMeses);
    const taxaConvertida = parseFloat(taxaAnual.replace(',', '.'));

    if (isNaN(valorInicialConvertido) || isNaN(aporteConvertido) || isNaN(periodoConvertido) || isNaN(taxaConvertida)) {
      Alert.alert('Erro', 'Preencha todos os campos com valores válidos.');
      return;
    }

    const montanteFinal = calcularInvestimento(valorInicialConvertido, aporteConvertido, periodoConvertido, taxaConvertida);
    setResultado(montanteFinal);
  };

  const limpar = () => {
    setValorInicial('');
    setAporteMensal('');
    setPeriodoMeses('');
    setTaxaAnual('');
    setResultado(null);
  };
  
  const totalInvestido =
    parseFloat(valorInicial.replace(',', '.') || '0') +
    parseFloat(aporteMensal.replace(',', '.') || '0') * parseInt(periodoMeses || '0');

  return (
    <Calculadora
      titulo="Investimento"
      subtitulo="Calcule o rendimento do seu investimento com aportes mensais"
    >
      <View style={estilos.containerLogo}>
        <Image
          style={estilos.logoImagem}
          source={require("../../assets/logotipo/logoInvestimento.png")}
        />
      </View>
      
      <CampoFormulario
        rotulo="Valor Inicial (R$)"
        value={valorInicial}
        onChangeText={setValorInicial}
        placeholder="Ex: 1.000"
      />
      
      <CampoFormulario
        rotulo="Aporte Mensal (R$)"
        value={aporteMensal}
        onChangeText={setAporteMensal}
        placeholder="Ex: 500"
      />
      
      <CampoFormulario
        rotulo="Período (meses)"
        value={periodoMeses}
        onChangeText={setPeriodoMeses}
        placeholder="Ex: 12"
      />
      
      <CampoFormulario
        rotulo="Taxa ao Ano (%)"
        value={taxaAnual}
        onChangeText={setTaxaAnual}
        placeholder="Ex: 10.5"
      />

      <View style={estilos.containerBotoes}>
        <BotaoPrimario titulo="Calcular" onPress={calcular} cor="#10B981" />
        <BotaoPrimario titulo="Limpar" onPress={limpar} cor="#6B7280" />
      </View>

      {resultado !== null && (
        <ExibirResultado
          titulo="Montante Final"
          valor={formatarMoeda(resultado)}
          detalhes={[
            { rotulo: 'Valor Investido', valor: formatarMoeda(totalInvestido) },
            { rotulo: 'Total em Juros', valor: formatarMoeda(resultado - totalInvestido) },
          ]}
          corTema="#059669"
          corFundo="#ECFDF5"
        />
      )}
    </Calculadora>
  );
};

export default TelaInvestimento;