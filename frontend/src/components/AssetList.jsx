import axios from 'axios';
import { motion } from 'framer-motion';
import { FaTrash, FaCoins, FaChartLine } from 'react-icons/fa';

/**
 * Komponen AssetList
 * Menampilkan daftar aset investasi yang tersedia
 * 
 * Fitur:
 * - Menampilkan semua aset dalam bentuk card
 * - Menampilkan jumlah total aset
 * - Fungsi hapus aset dengan konfirmasi
 * - Tampilan kosong jika tidak ada aset
 */
function AssetList({ assets, onAssetDeleted, apiUrl }) {  
    /**
     * Fungsi untuk menghapus aset
     * Menampilkan konfirmasi sebelum menghapus dan berkomunikasi dengan backend
     * 
     * @param {number} assetId - ID aset yang akan dihapus
     */
    const handleDelete = async (assetId) => {
        // Konfirmasi sebelum menghapus
        if (window.confirm('Apakah Anda yakin ingin menghapus aset ini?')) {
            try {
                // Kirim permintaan hapus ke backend
                await axios.delete(`${apiUrl}/api/assets/${assetId}`);
                
                // Panggil fungsi callback untuk memperbarui UI di parent component
                onAssetDeleted(assetId);
            } catch (error) {
                console.error("Gagal menghapus aset:", error);
                alert('Gagal menghapus aset.');
            }
        }
    };

    // Tampilkan pesan jika tidak ada aset
    if (assets.length === 0) {
        return (
            <div className="list-container">
                {/* Header dengan ikon */}
                <h2 style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                    <FaCoins style={{color: 'var(--primary-accent)'}} />
                    Daftar Aset Tersedia
                </h2>
                
                {/* Tampilan kosong */}
                <div className="empty-state">
                    <p>Belum ada aset. Silakan tambahkan aset baru melalui form.</p>
                </div>
            </div>
        );
    }

    // Tampilkan daftar aset
    return (
        <div className="list-container">
            {/* Header dengan ikon */}
            <h2 style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                <FaCoins style={{color: 'var(--primary-accent)'}} />
                Daftar Aset Tersedia
            </h2>
            
            {/* Informasi jumlah aset */}
            <div style={{marginBottom: '1rem', padding: '1rem', backgroundColor: 'rgba(32, 201, 151, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--primary-accent)'}}>
                <p style={{margin: 0, fontSize: '0.9rem'}}>
                    <strong>{assets.length}</strong> aset tersedia untuk optimasi portofolio
                </p>
            </div>
            
            {/* Daftar aset dalam bentuk card dengan animasi */}
            {assets.map((asset, index) => (
                <motion.div
                    key={asset.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="asset-card visible"
                >
                    <div className="asset-info">
                        {/* Nama aset dengan ikon */}
                        <h3 style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                            <FaChartLine style={{color: 'var(--primary-accent)', fontSize: '0.9rem'}} />
                            {asset.name}
                        </h3>
                        
                        {/* Detail aset */}
                        <div className="asset-details">
                            Harga: <strong>Rp {asset.price.toLocaleString('id-ID')}</strong> | 
                            Estimasi Return: <strong>{asset.expectedReturn}%</strong>
                        </div>
                    </div>
                    
                    {/* Tombol hapus */}
                    <div className="asset-actions">
                        <button onClick={() => handleDelete(asset.id)} title="Hapus Aset">
                            <FaTrash />
                        </button>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

export default AssetList;