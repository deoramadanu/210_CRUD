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
app.get('/biodata', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM biodata');
        res.status(200).json({
            message: "Berhasil mengambil data biodata",
            data: result.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});


// 6. Menjalankan Server Express
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});