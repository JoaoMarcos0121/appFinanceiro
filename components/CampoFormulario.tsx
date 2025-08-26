import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';

interface PropriedadesCampoFormulario extends TextInputProps {
  rotulo: string;
}

const CampoFormulario: React.FC<PropriedadesCampoFormulario> = ({ rotulo, ...propriedades }) => {
  return (
    <View style={estilos.container}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        style={estilos.input}
        placeholderTextColor="#9CA3AF"
        keyboardType="numeric"
        {...propriedades}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  rotulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
});

export default CampoFormulario;