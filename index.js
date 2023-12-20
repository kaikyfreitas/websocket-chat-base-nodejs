const express = require('express');
const http = require('http');
const { WebSocketServer } = require('ws');
const path = require('path');

const app = express();
// Usaremos uma nova porta
const PORT = 8080; 

// --- Servidor HTTP ---
// Serve nossa página estática do chat
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Cria um servidor HTTP a partir da nossa aplicação Express
const server = http.createServer(app);

// --- Servidor WebSocket ---
// Anexa o servidor WebSocket ao servidor HTTP
const wss = new WebSocketServer({ server });

console.log('Aguardando conexões WebSocket...');

// Evento 'connection': disparado quando um novo cliente se conecta
wss.on('connection', (ws) => {
    console.log('✅ Novo cliente conectado!');

    // Evento 'message': disparado quando o servidor recebe uma mensagem de um cliente
    ws.on('message', (message) => {
        console.log(`Mensagem recebida: ${message}`);

        // Lógica de Broadcast: envia a mensagem para TODOS os outros clientes conectados
        wss.clients.forEach((client) => {
            // Verifica se o cliente está conectado e não é o cliente que enviou a msg
            if (client !== ws && client.readyState === ws.OPEN) {
                client.send(message.toString());
            }
        });
    });

    // Evento 'close': disparado quando um cliente se desconecta
    ws.on('close', () => {
        console.log('❌ Cliente desconectado.');
    });
});

// Inicia o servidor HTTP (e o WebSocket junto)
server.listen(PORT, () => {
    console.log(`🚀 Servidor de Chat rodando em http://localhost:${PORT}`);
});