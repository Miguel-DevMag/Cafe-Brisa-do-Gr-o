Exemplo:

Add files via upload
 Brisa do Grão Site de Cafeteria — Imersão Alura 2025

O Brisa do Grão é um site moderno e responsivo criado com passe nas aulas da Imersão Alura.
Ele apresenta uma cafeteria fictícia com página inicial, seção sobre, menu dinâmico e endereço integrado ao Google Maps.

Todo o cardápio é gerado automaticamente a partir de um arquivo JSON externo, e o sistema inclui uma busca inteligente (fuzzy, search) capaz de encontrar itens mesmo com erros de digitação, acentos faltando ou letras fora de ordem.

 -Funcionalidades e Menu dinâmico:

.Produtos carregados a partir do arquivo cafe.json.
.Geração automática dos cards pelo script.js.
.Exibição de preço atual e preço antigo (cortado).

-Busca inteligente:

.Reconhece nomes mesmo com erros (ex.: "capu", "cap").
.Ignora acentos ("cafe" encontra "café").
.Filtra em tempo real após clicar no botão Buscar.

-Layout profissional:

.Estilo responsivo com CSS puro.
.Hero com imagem de fundo.
.Seções organizadas: Home, Sobre, Menu e Endereço.
.Mapa integrado via Google Maps Embed.

Código simples e direto:

.HTML5,CSS3,JavaScript puro, JSON para armazenamento dos cafés.

📂 Estrutura do Projeto
📁 projeto/Café-Brisa-do-Grão
-index.html
- style.css
- script.js
- cafe.json

-Tecnologias utilizadas:

.HTML5
.CSS3
.JavaScript (DOM, fetch, manipulação de arrays)
.JSON
.Google Fonts
.Google Maps Embed

-Como executar o projeto:

.Baixe ou clone o repositório:
.Abra o arquivo index.html em qualquer navegador.

- Importante:
Para que o JSON carregue corretamente, use Live Server ou hospede em um ambiente que permita requisições fetch.

.Exemplo com Live Server (VS Code):
.Clique com botão direito em index.html
.Selecione Open with Live Server.

Projeto criado como parte da Imersão Alura 2025, unindo prática, criatividade e código limpo.
