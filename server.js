const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const secretKey = 'rahasia'; // Kunci rahasia untuk verifikasi

// Middleware untuk verifikasi token
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');

    // Jika token tidak disertakan di header
    if (!token) {
        return res.status(401).json({ message: 'Akses ditolak, token tidak ada.' });
    }

    try {
        // Proses pengecekan apakah token asli dan belum expired
        const decoded = jwt.verify(token, secretKey);
        req.user = decoded; 
        next(); // Lanjut ke fungsi utama jika token valid
    } catch (error) {
        return res.status(401).json({ message: 'Token tidak valid.' });
    }
};

// Endpoint yang diproteksi dengan verifyToken
app.get('/secure-endpoint', verifyToken, (req, res) => {
    const { username } = req.user;
    res.json({ message: `Akses diberikan. Selamat datang ${username}!` });
});

app.listen(3000, () => {
    console.log('Server berjalan di port 3000');
});