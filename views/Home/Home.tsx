import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image } from 'react-native';
import { usarDadosFinanceiros } from '../../hooks/DadosFinanceiros';
import { formatarMoeda } from '../../utils/formatar';
import estilos from './styles';

interface Props {
  // ta funcionando desse jeito, entao nao mexe nao
  navigation: TelaHome;
};

const TelaHome: React.FC<Props> = ({ navigation }) => {
  const { dados: dadosFinanceiros, carregando } = usarDadosFinanceiros();

  const renderizarInfoMercado = () => {
    if (carregando) {
      return (
        <View style={estilos.containerCarregando}>
          <ActivityIndicator size="large" color="#2E86AB" />
          <Text style={estilos.textoCarregando}>Carregando dados...</Text>
        </View>
      );
    }

    return (
      <View style={estilos.infoMercado}>
        {dadosFinanceiros?.moedas?.USD && (
          <View style={estilos.cartaoInfo}>
            <Text style={estilos.tituloInfo}>Dólar (USD)</Text>
            <Text style={estilos.valorInfo}>
              {formatarMoeda(dadosFinanceiros.moedas.USD.compra)}
            </Text>
          </View>
        )}
        {dadosFinanceiros?.taxas?.[0] && (
          <>
            <View style={estilos.cartaoInfo}>
              <Text style={estilos.tituloInfo}>Taxa Selic</Text>
              <Text style={estilos.valorInfo}>
                {dadosFinanceiros.taxas[0].selic.toFixed(2)}% a.a.
              </Text>
            </View>
            <View style={estilos.cartaoInfo}>
              <Text style={estilos.tituloInfo}>CDI</Text>
              <Text style={estilos.valorInfo}>
                {dadosFinanceiros.taxas[0].cdi.toFixed(2)}% a.a.
              </Text>
            </View>
          </>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={estilos.container}>
      <View style={estilos.containerLogo}>
        <Image
          style={estilos.logoImagem}
          source={require("../../assets/logotipo/logoHome.png")}
        />
      </View>

      <View style={estilos.containerInfo}>
        <Text style={estilos.tituloSecao}>Informações do Mercado</Text>
        {renderizarInfoMercado()}
      </View>

      <View style={estilos.containerBotoes}>
        <TouchableOpacity
          style={[estilos.botao, estilos.botaoInvestimento]}
          onPress={() => navigation.navigate('Investimento')}
        >
          <Text style={estilos.textoBotao}>Simulador de Investimento</Text>
          <Text style={estilos.subtextoBotao}>Calcule seus rendimentos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilos.botao, estilos.botaoFinanciamento]}
          onPress={() => navigation.navigate('Financiamento')}
        >
          <Text style={estilos.textoBotao}>Simulador de Financiamento</Text>
          <Text style={estilos.subtextoBotao}>Calcule suas parcelas</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default TelaHome;