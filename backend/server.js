const express = require('express');
const cors = require('cors');
const assetsRouter = require('./routes/assets');
const optimizeRouter = require('./routes/optimize'); // Akan kita gunakan nanti

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json()); // Penting untuk membaca body dari request POST

// Rute utama
app.use('/api/assets', assetsRouter);
app.use('/api/optimize', optimizeRouter);

app.listen(port, () => {
    console.log(`Backend server profesional berjalan di http://localhost:${port}`);
});