import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import AnalysisChart from './AnalysisChart.jsx';
import { FaBolt, FaChartLine, FaCalculator } from 'react-icons/fa';

/**
 * Komponen Optimizer
 * Komponen utama untuk optimasi portofolio investasi dan analisis performa algoritma
 * 
 * Fitur:
 * - Input modal investasi
 * - Optimasi portofolio menggunakan algoritma knapsack
 * - Visualisasi perbandingan performa algoritma
 * - Tampilan hasil optimal dan statistik performa
 */
function Optimizer({ apiUrl }) {
    // State untuk manajemen data
    const [capacity, setCapacity] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState(null);
    const [error, setError] = useState('');

    /**
     * Fungsi untuk menjalankan optimasi portofolio
     * Mengirim permintaan ke backend dan menerima hasil optimasi + analisis performa
     */
    const handleOptimize = async () => {
        // Validasi input
        if (!capacity || capacity <= 0) {
            setError('Silakan masukkan jumlah modal yang valid.');
            return;
        }
        
        // Reset state dan mulai loading
        setIsLoading(true);
        setError('');
        setResults(null);
        
        try {
            // Kirim permintaan optimasi ke backend
            const response = await axios.post(`${apiUrl}/api/optimize`, {
                capacity: parseInt(capacity, 10)
            });
            
            // Simpan hasil
            setResults(response.data);
        } catch (err) {
            console.error("Error saat optimisasi:", err);
            setError('Terjadi kesalahan saat berkomunikasi dengan server. Silakan coba lagi.');
        } finally {
            // Hentikan loading
            setIsLoading(false);
        }
    };

    return (
        <div className="optimizer-container">
            {/* Header dengan ikon */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem'}}
            >
                <FaBolt style={{color: 'var(--primary-accent)', fontSize: '1.5rem'}} />
                <h2 style={{margin: 0}}>Portfolio Optimizer</h2>
            </motion.div>
            
            {/* Deskripsi */}
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="optimizer-desc"
            >
                Masukkan total modal yang Anda miliki untuk mendapatkan rekomendasi portofolio dengan keuntungan maksimal.
            </motion.p>
            
            {/* Form input modal */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="form-group"
            >
                <label htmlFor="capacity">Total Modal (Kapasitas)</label>
                <input
                    type="number"
                    id="capacity"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    placeholder="Contoh: 5000"
                    min="1"
                />
            </motion.div>
            
            {/* Tombol optimasi dengan loading state */}
            <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                onClick={handleOptimize} 
                disabled={isLoading} 
                className="form-button optimizer-button"
            >
                {isLoading ? (
                    <>
                        <span className="spinner" style={{marginRight: '0.5rem'}}></span>
                        Menganalisis...
                    </>
                ) : (
                    <>
                        <FaCalculator style={{marginRight: '0.5rem'}} />
                        Jalankan Optimisasi
                    </>
                )}
            </motion.button>

            {/* Tampilkan error jika ada */}
            {error && (
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="error-message" 
                    style={{marginTop: '1rem'}}
                >
                    {error}
                </motion.p>
            )}

            {/* Tampilkan loading state */}
            {isLoading && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{textAlign: 'center', padding: '2rem'}}
                >
                    <div className="spinner" style={{margin: '0 auto 1rem'}}></div>
                    <p>Menganalisis portofolio dan membandingkan algoritma...</p>
                </motion.div>
            )}

            {/* Tampilkan hasil jika tersedia */}
            {results && (
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="results-section" 
                    id="analysis"
                >
                    {/* Header hasil optimasi */}
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem'}}>
                        <FaChartLine style={{color: 'var(--primary-accent)', fontSize: '1.25rem'}} />
                        <h3 style={{margin: 0}}>Hasil Optimisasi</h3>
                    </div>
                    
                    {/* Ringkasan hasil */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="summary-card"
                    >
                        <p>Total Nilai Aset: <strong>Rp {results.optimalPortfolio.totalValue.toLocaleString('id-ID')}</strong></p>
                        <p>Estimasi Keuntungan Maksimal: <strong>{results.optimalPortfolio.totalReturn.toFixed(2)}%</strong></p>
                    </motion.div>

                    {/* Daftar aset yang direkomendasikan */}
                    <h4>Aset yang Direkomendasikan:</h4>
                    {results.optimalPortfolio.assets.length > 0 ? (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem'}}
                        >
                            {results.optimalPortfolio.assets.map((asset, index) => (
                                <motion.div
                                    key={asset.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                    className="asset-card simple"
                                >
                                    <div>
                                        <strong>{asset.name}</strong>
                                        <div style={{fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem'}}>
                                            Harga: Rp {asset.price.toLocaleString('id-ID')} | 
                                            Return: {asset.expectedReturn.toFixed(2)}%
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="empty-state" 
                            style={{textAlign: 'center', padding: '2rem', color: 'var(--text-muted)'}}
                        >
                            <p>Tidak ada aset yang dapat dipilih dengan modal yang diberikan.</p>
                        </motion.div>
                    )}

                    {/* Garis pemisah */}
                    <hr />
                    
                    {/* Header analisis performa */}
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem'}}>
                        <FaChartLine style={{color: 'var(--primary-accent)', fontSize: '1.25rem'}} />
                        <h3 style={{margin: 0}}>Analisis Kinerja Algoritma</h3>
                    </div>
                    
                    {/* Deskripsi analisis */}
                    <p style={{color: 'var(--text-muted)', marginBottom: '1.5rem'}}>
                        Perbandingan waktu eksekusi antara pendekatan rekursif (brute-force) dan iteratif (dynamic programming).
                    </p>
                    
                    {/* Grafik analisis performa */}
                    <AnalysisChart analysisData={results.performanceAnalysis} />
                    
                    {/* Box informasi kompleksitas */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        style={{marginTop: '2rem', padding: '1.5rem', backgroundColor: 'rgba(32, 201, 151, 0.05)', borderRadius: '8px', borderLeft: '4px solid var(--primary-accent)'}}
                    >
                        <h4>Kompleksitas Waktu Algoritma</h4>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem'}}>
                            <div>
                                <h5 style={{color: 'var(--danger-color)', margin: '0 0 0.5rem 0'}}>Rekursif (Brute-Force)</h5>
                                <p style={{margin: '0.25rem 0', fontSize: '0.9rem'}}>Kelas Kompleksitas: O(2<sup>n</sup>)</p>
                                <p style={{margin: '0.25rem 0', fontSize: '0.9rem', color: 'var(--text-muted)'}}>Waktu eksekusi meningkat eksponensial dengan ukuran masukan.</p>
                            </div>
                            <div>
                                <h5 style={{color: 'var(--primary-accent)', margin: '0 0 0.5rem 0'}}>Iteratif (Dynamic Programming)</h5>
                                <p style={{margin: '0.25rem 0', fontSize: '0.9rem'}}>Kelas Kompleksitas: O(n×W)</p>
                                <p style={{margin: '0.25rem 0', fontSize: '0.9rem', color: 'var(--text-muted)'}}>Waktu eksekusi meningkat secara polinomial dengan ukuran masukan.</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
}

export default Optimizer;