import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';

interface PropriedadesBotaoPrimario extends TouchableOpacityProps {
  titulo: string;
  cor?: string;
}

const BotaoPrimario: React.FC<PropriedadesBotaoPrimario> = ({ titulo, cor = '#2E86AB', ...propriedades }) => {
  return (
    <TouchableOpacity style={[estilos.botao, { backgroundColor: cor }]} {...propriedades}>
      <Text style={estilos.textoBotao}>{titulo}</Text>
    </TouchableOpacity>
  );
};

const estilos = StyleSheet.create({
  botao: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BotaoPrimario;