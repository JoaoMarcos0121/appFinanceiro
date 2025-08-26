import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface PropriedadesExibirResultado {
  titulo: string;
  valor: string;
  detalhes: { rotulo: string; valor: string }[];
  corTema?: string;
  corFundo?: string;
}

const ExibirResultado: React.FC<PropriedadesExibirResultado> = ({
  titulo,
  valor,
  detalhes,
  corTema = '#059669',
  corFundo = '#ECFDF5',
}) => {
  return (
    <View style={[estilos.containerResultado, { backgroundColor: corFundo, borderLeftColor: corTema }]}>
      <Text style={[estilos.tituloResultado, { color: corTema }]}>{titulo}</Text>
      <Text style={[estilos.valorResultado, { color: corTema }]}>{valor}</Text>
      {detalhes.map((detalhe, indice) => (
        <Text key={indice} style={[estilos.infoResultado, { color: corTema }]}>
          {detalhe.rotulo}: <Text style={estilos.negrito}>{detalhe.valor}</Text>
        </Text>
      ))}
    </View>
  );
};

const estilos = StyleSheet.create({
  containerResultado: {
    marginTop: 32,
    padding: 24,
    borderRadius: 16,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tituloResultado: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  valorResultado: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
  },
  infoResultado: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 24,
  },
  negrito: {
    fontWeight: '700',
  },
});

export default ExibirResultado;
