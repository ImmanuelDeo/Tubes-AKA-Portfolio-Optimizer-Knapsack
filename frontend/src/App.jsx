import React, { useState, useEffect } from 'react';
import OnePageLayout from './components/OnePageLayout.jsx';
import ParallaxHero from './components/ParallaxHero.jsx';
import Optimizer from './components/Optimizer.jsx';

// Asset Carousel Component
const AssetCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [assets, setAssets] = useState([]);
    
    // Fetch assets from backend
    useEffect(() => {
        const fetchAssets = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/assets');
                const data = await response.json();
                setAssets(data);
            } catch (error) {
                console.error('Error fetching assets:', error);
                // Fallback to sample data if fetch fails
                setAssets([
                    { id: 1, name: "Saham BBCA", price: 1500, expectedReturn: 12 },
                    { id: 2, name: "Obligasi Pemerintah", price: 1000, expectedReturn: 7 },
                    { id: 3, name: "Reksa Dana", price: 1200, expectedReturn: 9 }
                ]);
            }
        };
        
        fetchAssets();
    }, []);

    // Auto-rotate carousel
    useEffect(() => {
        if (assets.length > 1) {
            const interval = setInterval(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % assets.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [assets.length]);

    // Handle case when assets are still loading
    if (assets.length === 0) {
        return <div className="asset-carousel">Loading assets...</div>;
    }

    const currentAsset = assets[currentIndex];

    return (
        <div className="asset-carousel">
            <div className="carousel-container">
                <div className="carousel-content">
                    <div className="asset-card-simple">
                        <div className="asset-info">
                            <h3>{currentAsset.name}</h3>
                            <div className="asset-details">
                                <p>Harga: Rp {currentAsset.price.toLocaleString('id-ID')}</p>
                                <p>Return: {currentAsset.expectedReturn.toFixed(2)}%</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                {assets.length > 1 && (
                    <>
                        <div className="carousel-indicators">
                            {assets.map((_, index) => (
                                <button
                                    key={index}
                                    className={`indicator ${index === currentIndex ? 'indicator--active' : ''}`}
                                    onClick={() => setCurrentIndex(index)}
                                />
                            ))}
                        </div>
                
                        <button 
                            className="carousel-nav carousel-nav--prev"
                            onClick={() => setCurrentIndex((currentIndex - 1 + assets.length) % assets.length)}
                        >
                            ‹
                        </button>
                        <button 
                            className="carousel-nav carousel-nav--next"
                            onClick={() => setCurrentIndex((currentIndex + 1) % assets.length)}
                        >
                            ›
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

// Asset Form Component
const AssetForm = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [expectedReturn, setExpectedReturn] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch('http://localhost:5000/api/assets', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    price: parseInt(price, 10),
                    expectedReturn: parseFloat(expectedReturn)
                }),
            });
            
            if (response.ok) {
                // Reset form
                setName('');
                setPrice('');
                setExpectedReturn('');
                alert('Aset berhasil ditambahkan!');
            } else {
                alert('Gagal menambahkan aset.');
            }
        } catch (error) {
            console.error('Error adding asset:', error);
            alert('Terjadi kesalahan saat menambahkan aset.');
        }
    };

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="assetName">Nama Aset</label>
                <input 
                    type="text" 
                    id="assetName"
                    placeholder="Masukkan nama aset" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="assetPrice">Harga Aset (Rp)</label>
                <input 
                    type="number" 
                    id="assetPrice"
                    placeholder="Masukkan harga aset" 
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="assetReturn">Estimasi Return (%)</label>
                <input 
                    type="number" 
                    id="assetReturn"
                    placeholder="Masukkan estimasi return dalam persen" 
                    value={expectedReturn}
                    onChange={(e) => setExpectedReturn(e.target.value)}
                    step="0.01"
                    min="0"
                    required
                />
            </div>
            <button 
                type="submit"
                className="form-button"
            >
                Tambah Aset
            </button>
        </form>
    );
};



function App() {
  return (
    <OnePageLayout>
      {/* Hero Section */}
      <div id="home" className="onepage-section onepage-section--hero">
        <ParallaxHero />
      </div>
      
      {/* Dashboard Section - Only Carousel */}
      <div id="dashboard" className="onepage-section onepage-section--compact">
        <div className="dashboard-parallax">
            <div className="section-header" style={{ textAlign: 'center', margin: '0 auto 4rem', position: 'relative', zIndex: 2, maxWidth: '1200px', marginLeft: '180px' }}>
                <h2 className="section-title">Dashboard Aset</h2>
                <p className="section-subtitle" style={{ color: '#000000', marginLeft: '245px' }}>
                    Lihat dan kelola semua aset investasi Anda dalam satu tempat.
                </p>
            </div>
            
            <div className="asset-display" style={{ width: '100%', position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'center', padding: '0', maxWidth: '1200px', margin: '0 auto' }}>
                <AssetCarousel />
            </div>
        </div>
      </div>
      
      {/* Add Asset Section */}
      <div id="add-asset" className="onepage-section onepage-section--white">
        <div className="onepage-section__content">
            <div className="section-content">
                <h2 className="section-title">Tambah Aset Baru</h2>
                <p className="section-description">
                    Tambahkan aset investasi baru ke dalam portofolio Anda. Masukkan nama aset, harga, dan estimasi keuntungan.
                </p>
                
                <AssetForm />
            </div>
            
            <div className="parallax-image-section parallax-image-section--stock3" />
        </div>
      </div>
      
      {/* Optimizer Section */}
      <div id="optimizer" className="onepage-section optimizer-section">
        <div className="onepage-section__content">
            <div className="parallax-image-section parallax-image-section--stock4" />
            
            <div className="section-content">
                <h2 className="section-title">Portfolio Optimizer</h2>
                <p className="section-description">
                    Optimalkan portofolio investasi Anda dengan algoritma knapsack. Masukkan total modal Anda untuk mendapatkan rekomendasi portofolio optimal.
                </p>
                
                <Optimizer apiUrl="http://localhost:5000" />
            </div>
        </div>
      </div>
      
      {/* About Section */}
      <div id="about" className="onepage-section onepage-section--white">
        <div className="onepage-section__content">
            <div className="section-content">
                <h2 className="section-title">Tentang Proyek Ini</h2>
                <p style={{ color: '#000000' }}>
                    Proyek ini merupakan implementasi algoritma knapsack untuk optimasi portofolio investasi 
                    dengan dua pendekatan berbeda: rekursif (Brute-Force) dan iteratif (Dynamic Programming).
                    Alat ini membandingkan performa kedua pendekatan dalam hal waktu eksekusi untuk berbagai ukuran masukan, 
                    memberikan wawasan tentang kompleksitas waktu masing-masing algoritma.
                </p>
                
                <div className="algorithm-info">
                    <div className="algorithm-card recursive">
                        <h4>Rekursif (Brute-Force)</h4>
                        <p style={{ color: '#000000' }}>Pendekatan langsung yang mengevaluasi semua kemungkinan kombinasi.</p>
                        <p style={{ color: '#000000' }}><strong>Kompleksitas Waktu:</strong> O(2<sup>n</sup>)</p>
                        <p style={{ color: '#000000' }}><strong>Kompleksitas Ruang:</strong> O(n)</p>
                    </div>
                    <div className="algorithm-card iterative">
                        <h4>Iteratif (Dynamic Programming)</h4>
                        <p style={{ color: '#000000' }}>Pendekatan yang menyimpan hasil perhitungan sebelumnya untuk efisiensi.</p>
                        <p style={{ color: '#000000' }}><strong>Kompleksitas Waktu:</strong> O(n×W)</p>
                        <p style={{ color: '#000000' }}><strong>Kompleksitas Ruang:</strong> O(n×W)</p>
                    </div>
                </div>
            </div>
            
            <div className="parallax-image-section parallax-image-section--stock1" />
        </div>
      </div>
    </OnePageLayout>
  );
}

export default App;