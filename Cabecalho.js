import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.tituloCabecalho}>Capítulo 06 - Componentes UI</Text>
      <Text style={estilos.subtituloCabecalho}>TextInput || TouchableHighlight</Text>
    </View>
  );
}

export default Cabecalho;
