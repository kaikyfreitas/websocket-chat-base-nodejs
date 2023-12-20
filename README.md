# Chat em Tempo Real com WebSockets

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey?logo=express)
![ws](https://img.shields.io/badge/ws-Websocket-blue)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Uma aplicação de chat em tempo real que demonstra o poder dos **WebSockets**. O projeto consiste em um servidor back-end (Node.js) que gerencia as conexões e distribui as mensagens, e um cliente front-end (HTML/CSS/JS) que permite a interação do usuário.

## ✨ Conceitos Principais

-   **WebSocket vs HTTP:** Diferente do ciclo de requisição-resposta do HTTP, os WebSockets estabelecem uma conexão full-duplex (bidirecional) e persistente entre o cliente e o servidor. Isso permite que o servidor envie dados para o cliente a qualquer momento, sem que o cliente precise fazer uma nova requisição.
-   **Servidor WebSocket (`ws`):** A biblioteca `ws` é usada para criar um servidor WebSocket que "escuta" por novas conexões.
-   **Broadcast:** Quando o servidor recebe uma mensagem de um cliente, ele a retransmite (broadcast) para todos os outros clientes conectados, criando a experiência de um chat em grupo.

## 📦 Instalação e Configuração

1.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd websocket-chat-base-nodejs
    npm install
    ```

2.  Nenhuma configuração de variáveis de ambiente é necessária.

## ▶️ Como Executar

```bash
npm run dev