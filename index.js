const express = require('express');
const { WebSocketServer } = require('ws');

const app = express();
const port = 3000;

// Auto UUID generate
const userID = require('crypto').randomUUID();
const credit = "Replit-VLESS";

app.get('/', (req, res) => {
  const host = req.headers.host;
  const vlessURL = `vless://${userID}@${host}:443?encryption=none&security=tls&sni=${host}&fp=chrome&type=ws&host=${host}&path=%2Fws#${credit}`;
  
  const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>🚀 Replit VLESS</title>
    <style>
        body { font-family: Arial; margin: 20px; background: #f0f8ff; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 15px; }
        .btn { background: #28a745; color: white; padding: 15px 25px; border-radius: 8px; border: none; margin: 10px; }
        .config-box { background: #fff3cd; padding: 20px; border-radius: 10px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Replit VLESS Server</h1>
        <p><strong>Status:</strong> 🟢 ONLINE</p>
        <p><strong>Server:</strong> ${host}</p>
        <p><strong>UUID:</strong> ${userID}</p>
        
        <div class="config-box">
            <strong>VLESS Config:</strong><br>
            <code id="config">${vlessURL}</code>
        </div>
        
        <button class="btn" onclick="copyConfig()">📋 Copy Config</button>
        
        <script>
            function copyConfig() {
                const config = document.getElementById('config').innerText;
                navigator.clipboard.writeText(config);
                alert('✅ Config copied! Paste in V2RayNG');
            }
        </script>
    </div>
</body>
</html>
  `;
  res.send(html);
});

const server = app.listen(port, () => {
  console.log('🚀 VLESS Server started on Replit!');
  console.log('🔑 UUID:', userID);
});

// WebSocket server
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  console.log('✅ Client connected');
  
  ws.on('message', (data) => {
    console.log('📨 Received data');
    const response = Buffer.from([0x01, 0x00]);
    ws.send(response);
  });
  
  ws.on('close', () => {
    console.log('🔌 Client disconnected');
  });
});
