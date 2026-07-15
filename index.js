const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// 1. Konfigurasi Connection Pool ke PostgreSQL
const pool = new Pool({
    user: 'postgres',          
    host: 'localhost',          
    database: 'mahasiswa',      
    password: '12102005',  
    port: 5432,                 
});

// Middleware agar Express bisa membaca JSON (WAJIB ADA)
app.use(express.json());

// 2. Membuat Method GET untuk Mengambil Data dari Tabel Biodata


// 6. Menjalankan Server Express
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});