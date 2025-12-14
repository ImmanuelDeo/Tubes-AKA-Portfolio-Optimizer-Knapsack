const express = require('express');
const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');
const router = express.Router();

/**
 * ALGORITMA KNAPSACK
 * 
 * Implementasi dua pendekatan untuk menyelesaikan masalah knapsack:
 * 1. Rekursif dengan memoization - untuk perbandingan performa
 * 2. Rekursif tanpa memoization (brute-force) - untuk perbandingan performa
 * 3. Iteratif (dynamic programming) - untuk solusi optimal
 */

/**
 * Knapsack rekursif dengan memoization
 * Pendekatan ini menyimpan hasil perhitungan sebelumnya untuk menghindari perhitungan ulang
 * Kompleksitas Waktu: O(n×W)
 * Kompleksitas Ruang: O(n×W)
 * 
 * @param {number[]} weights - Array berat/item (harga aset)
 * @param {number[]} values - Array nilai (return aset)
 * @param {number} capacity - Kapasitas knapsack (modal tersedia)
 * @param {number} n - Jumlah item
 * @param {Object} memo - Objek untuk menyimpan hasil perhitungan
 * @returns {number} Nilai maksimum yang dapat dicapai
 */
function knapsackRecursive(weights, values, capacity, n, memo = {}) {
    // Create a unique key for memoization
    const key = `${n}-${capacity}`;
    if (key in memo) return memo[key];
    
    // Kasus dasar
    if (n === 0 || capacity === 0) return 0;
    
    // Jika berat item terakhir lebih besar dari kapasitas, lewati item tersebut
    if (weights[n - 1] > capacity) {
        memo[key] = knapsackRecursive(weights, values, capacity, n - 1, memo);
        return memo[key];
    }
    
    // Bandingkan nilai dengan dan tanpa item terakhir
    const include = values[n - 1] + knapsackRecursive(weights, values, capacity - weights[n - 1], n - 1, memo);
    const exclude = knapsackRecursive(weights, values, capacity, n - 1, memo);
    memo[key] = Math.max(include, exclude);
    return memo[key];
}

/**
 * Knapsack rekursif tanpa memoization (brute-force)
 * Pendekatan ini mengevaluasi semua kemungkinan kombinasi
 * Kompleksitas Waktu: O(2^n)
 * Kompleksitas Ruang: O(n)
 * 
 * @param {number[]} weights - Array berat/item (harga aset)
 * @param {number[]} values - Array nilai (return aset)
 * @param {number} capacity - Kapasitas knapsack (modal tersedia)
 * @param {number} n - Jumlah item
 * @returns {number} Nilai maksimum yang dapat dicapai
 */
function knapsackRecursiveBruteForce(weights, values, capacity, n) {
    // Kasus dasar
    if (n === 0 || capacity === 0) return 0;
    
    // Jika berat item terakhir lebih besar dari kapasitas, lewati item tersebut
    if (weights[n - 1] > capacity) {
        return knapsackRecursiveBruteForce(weights, values, capacity, n - 1);
    }
    
    // Bandingkan nilai dengan dan tanpa item terakhir
    const include = values[n - 1] + knapsackRecursiveBruteForce(weights, values, capacity - weights[n - 1], n - 1);
    const exclude = knapsackRecursiveBruteForce(weights, values, capacity, n - 1);
    return Math.max(include, exclude);
}

/**
 * Knapsack iteratif (dynamic programming)
 * Pendekatan ini menggunakan tabel DP untuk menyimpan hasil perhitungan
 * Kompleksitas Waktu: O(n×W)
 * Kompleksitas Ruang: O(n×W)
 * 
 * @param {number[]} weights - Array berat/item (harga aset)
 * @param {number[]} values - Array nilai (return aset)
 * @param {number} capacity - Kapasitas knapsack (modal tersedia)
 * @param {number} n - Jumlah item
 * @returns {Object} Objek dengan nilai maksimum dan indeks item yang dipilih
 */
function knapsackIterative(weights, values, capacity, n) {
    // Buat tabel DP dengan ukuran (n+1) × (capacity+1)
    const dp = Array(n + 1).fill(null).map(() => Array(capacity + 1).fill(0));

    // Isi tabel DP
    for (let i = 1; i <= n; i++) {
        for (let w = 0; w <= capacity; w++) {
            // Jika berat item kurang dari atau sama dengan kapasitas saat ini
            if (weights[i - 1] <= w) {
                // Pilih nilai maksimum antara menyertakan atau tidak menyertakan item
                dp[i][w] = Math.max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]]);
            } else {
                // Tidak bisa menyertakan item, gunakan nilai dari baris sebelumnya
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    // Backtrack untuk menemukan item yang dipilih
    const chosenItems = [];
    let w = capacity;
    for (let i = n; i > 0 && dp[i][w] > 0; i--) {
        // Jika nilai berasal dari baris sebelumnya, maka item disertakan
        if (dp[i][w] !== dp[i - 1][w]) {
            chosenItems.push(i - 1); // Simpan indeks
            w -= weights[i - 1];
        }
    }

    return { maxValue: dp[n][capacity], chosenItemsIndices: chosenItems.reverse() };
}

/**
 * ENDPOINT API: Optimasi portofolio investasi
 * Endpoint ini menerima kapasitas modal dan mengembalikan:
 * 1. Portofolio optimal menggunakan algoritma knapsack iteratif
 * 2. Analisis performa antara pendekatan rekursif dan iteratif
 */
router.post('/', (req, res) => {
    const { capacity } = req.body;
    
    // Validasi input
    if (!capacity || capacity <= 0) {
        return res.status(400).json({ message: "Kapasitas modal harus valid." });
    }

    // 1. Baca data aset dari database
    const dbPath = path.join(__dirname, '..', 'data', 'assets.json');
    const assets = JSON.parse(fs.readFileSync(dbPath));
    
    const weights = assets.map(a => a.price);
    const values = assets.map(a => a.expectedReturn);
    const n = assets.length;

    // 2. Jalankan algoritma Iteratif untuk mendapatkan portofolio optimal
    const iterativeResult = knapsackIterative(weights, values, capacity, n);
    const chosenAssets = iterativeResult.chosenItemsIndices.map(index => assets[index]);
    const totalValue = chosenAssets.reduce((sum, item) => sum + item.price, 0);

    // 3. Jalankan analisis perbandingan performa
    const performanceAnalysis = {};
    
    // Untuk rekursif brute-force, batasi ukuran tes agar tidak terlalu lama
    const recursiveTestSizes = [5, 10, 15, 20, 25].filter(size => size <= n && size <= 25);
    const iterativeTestSizes = [5, 10, 20, 50, 100, 500, 1000, 2000, 5000, 10000].filter(size => size <= n);
    
    // Analisis Rekursif Brute-Force
    performanceAnalysis.recursive = recursiveTestSizes.map(size => {
        // Gunakan ukuran kapasitas yang lebih kecil untuk tes performa agar lebih cepat
        const testCapacity = Math.min(capacity, 1000);
        const startTime = performance.now();
        knapsackRecursiveBruteForce(weights.slice(0, size), values.slice(0, size), testCapacity, size);
        const endTime = performance.now();
        return { n: size, time: endTime - startTime };
    });
    
    // Analisis Iteratif
    performanceAnalysis.iterative = iterativeTestSizes.map(size => {
        // Gunakan ukuran kapasitas yang lebih kecil untuk tes performa agar lebih cepat
        const testCapacity = Math.min(capacity, 10000);
        const startTime = performance.now();
        knapsackIterative(weights.slice(0, size), values.slice(0, size), testCapacity, size);
        const endTime = performance.now();
        return { n: size, time: endTime - startTime };
    });

    // 4. Kirim semua hasil ke frontend
    res.json({
        optimalPortfolio: {
            assets: chosenAssets,
            totalValue: totalValue,
            totalReturn: iterativeResult.maxValue,
        },
        performanceAnalysis: performanceAnalysis
    });
});

module.exports = router;