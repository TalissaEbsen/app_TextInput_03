# Desafio 3 - Acerte o Filme

## Descrição do Projeto

Este projeto implementa um jogo interativo chamado "Acerte o Filme" onde o usuário deve adivinhar o nome do filme a partir de uma imagem exibida aleatoriamente.

## Estrutura do Projeto

```
app_TextInput_03/
├── App.js                          # Componente principal
├── app.json                        # Configuração do Expo
├── index.js                        # Ponto de entrada
├── package.json                    # Dependências
├── assets/                         # Recursos do projeto
└── src/
    ├── Componentes/
    │   ├── Cabecalho.js           # Componente do cabeçalho
    │   ├── Conteudo.js            # Componente do jogo
    │   └── Rodape.js              # Componente do rodapé
    ├── imagens/
    │   ├── sonic.jpg              # Imagem do Sonic
    │   ├── mario.jpg              # Imagem do Super Mario
    │   └── pikachu.jpg            # Imagem do Pikachu
    └── styleSheet/
        └── estilos.js             # Arquivo de estilos
```

## Componentes

### 1. Cabecalho.js
- Exibe o título "Capítulo 06 - Componentes UI"
- Mostra o subtítulo "TextInput || TouchableHighlight"
- Fundo em cor darkred (vermelho escuro)

### 2. Conteudo.js
- Contém a lógica principal do jogo
- Array com 3 filmes e suas imagens
- TextInput para o usuário digitar o nome do filme
- Botão "Verificar" para validar a resposta
- Botão "Próximo" para exibir outro filme
- Mensagens de acerto (verde) ou erro (vermelho)

### 3. Rodape.js
- Exibe o nome do usuário
- Exibe a data (29/04/2026)

## Funcionalidades

✓ Imagem aleatória ao iniciar o app
✓ TextInput com autoCapitalize para facilitar a digitação
✓ Validação de resposta com mensagens de feedback
✓ Cores em formato de nome (não números)
✓ Design sem parecer gerado por IA
✓ Estados gerenciados com useState e useEffect

## Como Usar

1. Abra o terminal e navegue até a pasta do projeto
2. Execute: `npm start` ou `expo start`
3. Use o Expo Go para visualizar o app no seu dispositivo

## Cores Utilizadas

- **darkred**: Cabeçalho
- **lightpink**: Área de conteúdo
- **wheat**: Fundo geral
- **mediumseagreen**: Botão Verificar
- **dodgerblue**: Botão Próximo
- **white**: Campos de entrada

## Personalizações

Para alterar o tema ou adicionar novos filmes, edite o arquivo `src/Componentes/Conteudo.js` e o array `filmes`.

## Notas Importantes

- As imagens devem ser colocadas na pasta `src/imagens/`
- O nome do usuário no rodapé deve ser alterado em `src/Componentes/Rodape.js`
- A data foi definida como 29/04/2026 conforme solicitado
