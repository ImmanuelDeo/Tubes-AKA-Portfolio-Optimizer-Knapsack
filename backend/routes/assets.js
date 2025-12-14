const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dbPath = path.join(__dirname, '..', 'data', 'assets.json');

// Helper function untuk membaca data
const readAssets = () => {
    const data = fs.readFileSync(dbPath);
    return JSON.parse(data);
};

// Helper function untuk menulis data
const writeAssets = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// GET /api/assets -> Mendapatkan semua aset
router.get('/', (req, res) => {
    const assets = readAssets();
    res.json(assets);
});

// POST /api/assets -> Menambah aset baru
router.post('/', (req, res) => {
    const assets = readAssets();
    const newAsset = {
        id: Date.now(), // ID unik sederhana
        name: req.body.name,
        price: parseInt(req.body.price, 10),
        expectedReturn: parseFloat(req.body.expectedReturn)
    };
    assets.push(newAsset);
    writeAssets(assets);
    res.status(201).json(newAsset);
});

// DELETE /api/assets/:id -> Menghapus aset
router.delete('/:id', (req, res) => {
    let assets = readAssets();
    const initialLength = assets.length;
    assets = assets.filter(asset => asset.id !== parseInt(req.params.id, 10));

    if (assets.length < initialLength) {
        writeAssets(assets);
        res.status(204).send(); // No Content
    } else {
        res.status(404).json({ message: "Asset not found" });
    }
});

module.exports = router;