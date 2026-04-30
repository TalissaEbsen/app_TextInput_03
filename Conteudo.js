import React, { useState, useEffect } from 'react';
import { View, Text, Image, TextInput, TouchableHighlight } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Conteudo() {
  const filmes = [{ nome: 'It', imagem: require('../imagens/it.jpg') }, { nome: 'Invocação do Mal', imagem: require('../imagens/invocacao.jpg') }, { nome: 'O Exorcista', imagem: require('../imagens/exorcista.jpg') }];

  const [indiceAtual, setIndiceAtual] = useState(0);
  const [resposta, setResposta] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [tipoMensagem, setTipoMensagem] = useState('');

  useEffect(() => {
    const indiceAleatorio = Math.floor(Math.random() * filmes.length);
    setIndiceAtual(indiceAleatorio);
    setResposta('');
    setMensagem('');
    setTipoMensagem('');
  }, []);

  function verificarResposta() {
    if (resposta.trim() === '') {
      setMensagem('Erro! Tente novamente.');
      setTipoMensagem('erro');
      return;
    }

    if (
      resposta.toLowerCase().trim() ===
      filmes[indiceAtual].nome.toLowerCase()
    ) {
      setMensagem('Acertou!');
      setTipoMensagem('acerto');
    } else {
      setMensagem('Erro! Tente novamente.');
      setTipoMensagem('erro');
    }
  }

  function proximo() {
    const novoIndice = Math.floor(Math.random() * filmes.length);
    setIndiceAtual(novoIndice);
    setResposta('');
    setMensagem('');
    setTipoMensagem('');
  }

  return (
    <View style={estilos.conteudo}>
      <Text style={estilos.titulo}>Acerte o Filme</Text>

      <Image source={filmes[indiceAtual].imagem} style={estilos.imagem} />

      <View style={estilos.inputContainer}>
        <TextInput style={estilos.input} placeholder="Digite o nome do filme" onChangeText={setResposta} value={resposta} autoCapitalize="words" />
      </View>

      <TouchableHighlight onPress={verificarResposta} style={estilos.botao}>
        <Text style={estilos.textoBotao}>Verificar</Text>
      </TouchableHighlight>

      <Text style={[estilos.mensagem, tipoMensagem === 'acerto' ? estilos.mensagemAcerto : estilos.mensagemErro]}>{mensagem}</Text>

      <TouchableHighlight onPress={proximo} style={estilos.botaoProximo}>
        <Text style={estilos.textoBotao}>Próximo</Text>
      </TouchableHighlight>
    </View>
  );
}

export default Conteudo;
