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

// 3. Membuat Method POST untuk Menambah Data Baru (Menggunakan ID Manual/Otomatis String)
app.post('/biodata', async (req, res) => {
    try {
        const { id, nama, nim, kelas } = req.body;
        const result = await pool.query(
            'INSERT INTO biodata(id, nama, nim, kelas) VALUES($1, $2, $3, $4) RETURNING *',
            [id, nama, nim, kelas]
        );
        
        res.status(201).json({
            message: "Berhasil menambahkan data biodata baru",
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});

// 4. Membuat Method PUT untuk Mengubah Data Berdasarkan ID
app.put('/biodata/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, nim, kelas } = req.body;
        const result = await pool.query(
            'UPDATE biodata SET nama = $1, nim = $2, kelas = $3 WHERE id = $4 RETURNING *',
            [nama, nim, kelas, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Data biodata tidak ditemukan" });
        }

        res.status(200).json({
            message: "Berhasil memperbarui data biodata",
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});

// 5. Membuat Method DELETE untuk Menghapus Data Berdasarkan ID
app.delete('/biodata/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'DELETE FROM biodata WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Data biodata tidak ditemukan" });
        }

        res.status(200).json({
            message: "Berhasil menghapus data biodata",
            data: result.rows[0]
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