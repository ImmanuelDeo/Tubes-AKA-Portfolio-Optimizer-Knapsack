import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaPlusCircle } from 'react-icons/fa';

/**
 * Komponen AssetForm
 * Form untuk menambahkan aset investasi baru ke dalam sistem
 * 
 * Fitur:
 * - Input nama aset, harga, dan estimasi return
 * - Validasi input
 * - Komunikasi dengan backend API
 * - Feedback loading dan error
 */
function AssetForm({ onAssetAdded, apiUrl }) {
    // State untuk manajemen form
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [expectedReturn, setExpectedReturn] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    /**
     * Fungsi untuk menangani submit form
     * Memvalidasi input, mengirim data ke backend, dan memperbarui UI
     * 
     * @param {Event} e - Event submit form
     */
    const handleSubmit = async (e) => {
        e.preventDefault(); // Mencegah reload halaman

        // Validasi input wajib
        if (!name || !price || !expectedReturn) {
            setError('Semua field harus diisi!');
            return;
        }

        // Validasi angka
        const priceValue = parseInt(price, 10);
        const returnValue = parseFloat(expectedReturn);
        
        if (isNaN(priceValue) || priceValue <= 0) {
            setError('Harga harus berupa angka positif!');
            return;
        }
        
        if (isNaN(returnValue) || returnValue <= 0) {
            setError('Estimasi keuntungan harus berupa angka positif!');
            return;
        }

        // Mulai proses loading dan reset error
        setIsLoading(true);
        setError('');

        // Siapkan data aset baru
        const newAsset = {
            name,
            price: priceValue,
            expectedReturn: returnValue,
        };

        try {
            // Kirim data ke backend API
            const response = await axios.post(`${apiUrl}/api/assets`, newAsset);
            
            // Panggil fungsi callback untuk memperbarui UI di parent component
            onAssetAdded(response.data);

            // Reset form setelah berhasil
            setName('');
            setPrice('');
            setExpectedReturn('');
        } catch (error) {
            console.error("Gagal menambahkan aset:", error);
            setError('Gagal menambahkan aset. Cek koneksi ke server.');
        } finally {
            // Hentikan loading
            setIsLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="form-container"
        >
            {/* Header form dengan ikon */}
            <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}
            >
                <FaPlusCircle style={{color: 'var(--primary-accent)'}} />
                Tambah Aset Potensial
            </motion.h2>
            
            {/* Form untuk input data aset */}
            <form onSubmit={handleSubmit}>
                {/* Input nama aset */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="form-group"
                >
                    <label htmlFor="name">Nama Aset</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Saham ABC"
                    />
                </motion.div>
                
                {/* Input harga aset */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="form-group"
                >
                    <label htmlFor="price">Harga (Bobot)</label>
                    <input
                        type="number"
                        id="price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Contoh: 1500"
                        min="1"
                    />
                </motion.div>
                
                {/* Input estimasi return */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="form-group"
                >
                    <label htmlFor="return">Estimasi Keuntungan % (Nilai)</label>
                    <input
                        type="number"
                        id="return"
                        step="0.1"
                        value={expectedReturn}
                        onChange={(e) => setExpectedReturn(e.target.value)}
                        placeholder="Contoh: 12.5"
                        min="0.1"
                    />
                </motion.div>
                
                {/* Tampilkan error jika ada */}
                {error && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="error-message" 
                        style={{marginTop: '1rem'}}
                    >
                        {error}
                    </motion.div>
                )}
                
                {/* Tombol submit dengan loading state */}
                <motion.button 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    type="submit" 
                    className="form-button" 
                    disabled={isLoading}
                >
                    {isLoading ? 'Menambahkan...' : 'Tambahkan Aset'}
                </motion.button>
            </form>
        </motion.div>
    );
}

export default AssetForm;