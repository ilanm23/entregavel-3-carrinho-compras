
# Entregável 3 - Carrinho de Compras

## Desenvolvimento de Interfaces Dinâmicas e Reativas

Projeto desenvolvido utilizando React, JavaScript e Tailwind CSS.

## Objetivo

Desenvolver uma aplicação interativa para praticar a manipulação de estados, eventos e validação de dados utilizando React.

## Funcionalidades

- Contador com incremento, decremento e reset.
- Listagem de produtos.
- Adicionar produtos ao carrinho.
- Remover produtos do carrinho.
- Cálculo automático do valor total.
- Feedback visual ao adicionar produtos.
- Formulário de checkout.
- Validação do campo nome.
- Mensagem de erro com borda vermelha.

## Tecnologias utilizadas

- React
- JavaScript
- Tailwind CSS
- Vite

## Como executar o projeto

1. Clonar o repositório.
2. Entrar na pasta do projeto.
3. Executar npm install.
4. Executar npm run dev.
5. Abrir o endereço indicado no terminal.

## Reflexão: Imutabilidade do Estado

Não devemos modificar o estado diretamente no React porque isso pode impedir que o sistema identifique corretamente as alterações realizadas nos dados.

Quando utilizamos carrinho.push(item), modificamos diretamente o array original, mantendo sua referência na memória.

Já o spread operator ([...carrinho, item]) cria um novo array contendo os elementos anteriores e o novo produto.

Dessa forma, o React consegue identificar a mudança de referência e atualizar a interface por meio do useState.

Portanto, trabalhar com a imutabilidade do estado torna a aplicação mais previsível, organizada e facilita o processo de renderização dos componentes.
