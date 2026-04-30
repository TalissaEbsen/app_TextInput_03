import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Text style={estilos.textoRodape}>Talissa Ebsen Teixeira</Text>
      <Text style={estilos.textoRodape}>29/04/2026</Text>
    </View>
  );
}

export default Rodape;
