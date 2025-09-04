$(document).ready(function() {
    var board = null;
    var game = new Chess();
    var socket = io();

    var onDragStart = function(source, piece, position, orientation) {
        // Jangan biarkan memindahkan bidak jika permainan berakhir
        if (game.game_over()) return false;

        // Hanya izinkan memindahkan bidak sesuai giliran
        if ((game.turn() === 'w' && piece.search(/^b/) !== -1) ||
            (game.turn() === 'b' && piece.search(/^w/) !== -1)) {
            return false;
        }
    };

    var onDrop = function(source, target) {
        // Lihat apakah langkahnya legal
        var move = game.move({
            from: source,
            to: target,
            promotion: 'q' // NOTE: selalu promosikan ke queen untuk kesederhanaan
        });

        // Jika langkah tidak legal, kembalikan
        if (move === null) return 'snapback';

        // Kirim langkah ke server
        socket.emit('move', move);
    };

    var onSnapEnd = function() {
        board.position(game.fen());
    };

    var cfg = {
        draggable: true,
        position: 'start',
        onDragStart: onDragStart,
        onDrop: onDrop,
        onSnapEnd: onSnapEnd,
        pieceTheme: 'https://unpkg.com/@chrisoakman/chessboardjs@1.0.0/dist/img/chesspieces/wikipedia/{piece}.png'
    };
    board = Chessboard('board', cfg);
    $('#board').addClass('maroon'); // Terapkan tema warna marun

    // Terima langkah dari server
    socket.on('move', function(move) {
        game.move(move);
        board.position(game.fen());
    });

    // Fitur Hint
    $('#hintButton').on('click', function() {
        var moves = game.moves();
        if (moves.length > 0) {
            var move = moves[Math.floor(Math.random() * moves.length)];
            alert('Saran langkah: ' + move);
        } else {
            alert('Tidak ada langkah yang tersedia.');
        }
    });
});
