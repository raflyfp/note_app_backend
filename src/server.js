// Mengimpor framework Express untuk membuat web server
import express from 'express';
// Mengimpor modul cors untuk mengizinkan cross-origin resource sharing
import cors from 'cors';
// Mengimpor modul routing dari routes.js
import routes from './routes.js';

// Inisialisasi aplikasi Express
const app = express();

// Menentukan port server: menggunakan port dari environment variable jika ada, atau default ke 3000
const port = process.env.PORT || 3000;

// Menentukan host server: menggunakan 'localhost' di lingkungan dev, atau '0.0.0.0' di produksi
const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';

// Mengaktifkan middleware CORS untuk mengizinkan akses dari domain luar (cross-origin)
app.use(cors({
  origin: '*'
}));

// Middleware untuk membaca request body berformat JSON
app.use(express.json());

// Menggunakan routes yang telah didefinisikan untuk semua path root ('/')
app.use('/', routes);

// Menjalankan server agar mendengarkan (listen) pada host dan port yang telah dikonfigurasi
app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});