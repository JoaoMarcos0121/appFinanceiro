import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  containerLogo: {
    alignItems: 'center',
    marginVertical: 24,
  },
  logoImagem: {
    width: 100,
    height: 100,
  },
  containerInfo: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  tituloSecao: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  infoMercado: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cartaoInfo: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  tituloInfo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  valorInfo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#059669',
  },
  containerBotoes: {
    marginHorizontal: 20,
    gap: 16,
  },
  botao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderLeftWidth: 4,
  },
  textoBotao: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtextoBotao: {
    fontSize: 14,
    color: '#6B7280',
  },
  containerCarregando: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  textoCarregando: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B7280',
  },
  botaoInvestimento: {
    borderLeftColor: '#059669',
  },
  botaoFinanciamento: {
    borderLeftColor: '#DC2626',
  },
});

