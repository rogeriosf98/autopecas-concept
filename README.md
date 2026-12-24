![AutoPeças Concept](imagens/demo/logo.svg)

# AutoPeças Concept

Loja fictícia de autopeças criada para portfólio. A página demonstra como apresentar categorias de veículos, explicar uma compra e orientar o visitante até um atendimento simulado. A identidade e as ilustrações são independentes da operação comercial que inspirou o projeto.

## Executar localmente

Abra `index.html` no navegador ou escolha **Open with Live Server** no VS Code se a extensão estiver disponível. Não há compilação, backend ou dependências para instalar.

## Experiência

- Cabeçalho compacto, navegação por seções e menu móvel com fechamento por Escape.
- Destaques e galeria com navegação manual, pausa e suporte à preferência por movimento reduzido. A galeria exibe de uma a três peças conforme o espaço disponível.
- Categorias ilustradas, cinco etapas de compra em texto e depoimentos fictícios.
- Botões de atendimento abrem um aviso local. Não há envio de mensagens, rastreamento de conversões, estoque, pagamentos ou pedidos reais.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | HTML semântico e ícones vetoriais |
| `css/` | Estilos por seção, variáveis e responsividade |
| `js/` | JavaScript nativo para menu, carrosséis e diálogo |
| `imagens/demo/` | Marca, favicon, veículos e componentes desenhados em SVG |
| `docs/DECISIONS.md` | [Decisões técnicas](docs/DECISIONS.md) |

## Autoria e recursos

Projeto de Rogério Ferreira. O código segue a [licença MIT](LICENSE). Os desenhos da demonstração foram construídos em código SVG e não representam modelos ou especificações técnicas reais.

O carregamento de [Montserrat](https://fonts.google.com/specimen/Montserrat) e [Roboto](https://fonts.google.com/specimen/Roboto) usa Google Fonts e requer acesso externo. Sem conexão, o navegador usa fontes do sistema. As fontes não são redistribuídas no projeto. Aplicam-se as condições dos respectivos titulares, inclusive para marcas de serviços mencionadas na interface.
