const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

io.on('connection', (socket) => {
    console.log('Pemain baru terhubung');

    socket.on('move', (move) => {
        // Kirim langkah ke semua pemain lain
        socket.broadcast.emit('move', move);
    });

    socket.on('disconnect', () => {
        console.log('Pemain terputus');
    });
});

server.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});
