# Catur Online

Game catur sederhana berbasis web untuk dua pemain di jaringan lokal.

## Fitur

-   **Multiplayer Online:** Dimainkan oleh dua orang secara *real-time*.
-   **Fitur Hint:** Memberikan saran langkah jika pemain bingung.
-   **Desain Kustom:** Papan catur dengan tema warna marun.

## Teknologi

-   **Frontend:** HTML, CSS, JavaScript (jQuery, chessboard.js, chess.js)
-   **Backend:** Node.js, Express, Socket.IO

## Cara Menjalankan

### Prasyarat

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di komputer Anda.

### Instalasi & Menjalankan

1.  **Clone repositori ini (jika belum):**
    ```sh
    git clone <url-repositori>
    cd <nama-direktori>
    ```

2.  **Instal dependensi:**
    Buka terminal di direktori proyek dan jalankan perintah berikut:
    ```sh
    npm install
    ```

3.  **Jalankan server:**
    Setelah instalasi selesai, jalankan perintah berikut:
    ```sh
    npm start
    ```
    Server akan berjalan di `http://localhost:3000`.

4.  **Mulai Bermain:**
    -   Buka browser web Anda dan navigasikan ke `http://localhost:3000`.
    -   Untuk bermain dengan pemain kedua, buka tab atau jendela browser baru dan navigasikan ke alamat yang sama.
    -   Langkah yang dibuat di satu jendela akan secara otomatis tersinkronisasi di jendela lainnya.
