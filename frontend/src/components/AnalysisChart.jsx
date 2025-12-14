// frontend/src/components/AnalysisChart.jsx

import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    LogarithmicScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// Daftarkan semua elemen yang akan kita gunakan di grafik
ChartJS.register(
    CategoryScale,
    LinearScale,
    LogarithmicScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

/**
 * Komponen AnalysisChart
 * Visualisasi perbandingan performa antara algoritma knapsack rekursif dan iteratif
 * 
 * Fitur:
 * - Grafik garis dengan skala logaritmik untuk perbedaan waktu yang signifikan
 * - Tooltip informatif dengan detail kompleksitas
 * - Statistik performa untuk masing-masing algoritma
 * - Kesimpulan perbandingan algoritma
 */
const AnalysisChart = ({ analysisData }) => {
    // Guard clause untuk memastikan data valid sebelum dirender
    if (!analysisData || !Array.isArray(analysisData.recursive) || !Array.isArray(analysisData.iterative)) {
        return (
            <div className="empty-state">
                <p>Menunggu data analisis yang valid...</p>
            </div>
        );
    }

    // Menggabungkan semua label 'n' yang unik dari kedua hasil tes
    const allLabels = [...new Set([...analysisData.recursive.map(d => d.n), ...analysisData.iterative.map(d => d.n)])].sort((a, b) => a - b);

    // Konfigurasi data untuk grafik
    const data = {
        labels: allLabels,
        datasets: [
            {
                label: 'Rekursif (Brute-Force) O(2^n)',
                data: analysisData.recursive.map(d => ({ x: d.n, y: d.time })),
                borderColor: 'rgb(220, 53, 69)', // Merah
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: 'rgb(220, 53, 69)',
                tension: 0.2,
                fill: false,
            },
            {
                label: 'Iteratif (Dynamic Programming) O(nW)',
                data: analysisData.iterative.map(d => ({ x: d.n, y: d.time })),
                borderColor: 'rgb(13, 110, 253)', // Biru
                backgroundColor: 'rgb(13, 110, 253)', // Non-transparent
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: 'rgb(13, 110, 253)',
                tension: 0.2,
                fill: false,
            },
        ],
    };

    // Konfigurasi opsi grafik
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        size: 13
                    }
                }
            },
            title: {
                display: true,
                text: 'Perbandingan Waktu Eksekusi Algoritma Knapsack',
                font: {
                    size: 18,
                    weight: 'bold'
                },
                padding: {
                    top: 10,
                    bottom: 30
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: {
                    size: 14,
                    weight: 'bold'
                },
                bodyFont: {
                    size: 13
                },
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            // Format waktu dengan presisi yang lebih baik
                            const time = context.parsed.y;
                            if (time < 1) {
                                label += time.toFixed(4) + ' ms';
                            } else if (time < 1000) {
                                label += time.toFixed(2) + ' ms';
                            } else {
                                label += (time / 1000).toFixed(2) + ' s';
                            }
                        }
                        return label;
                    },
                    afterLabel: function(context) {
                        // Tambahkan informasi kompleksitas untuk setiap titik
                        if (context.datasetIndex === 0) {
                            return 'Kompleksitas: O(2^n) - Eksponensial';
                        } else {
                            return 'Kompleksitas: O(n×W) - Polinomial';
                        }
                    }
                }
            }
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Ukuran Masukan (n) - Jumlah Aset',
                    font: {
                        size: 14,
                        weight: 'bold'
                    }
                },
                grid: {
                    display: false
                },
                ticks: {
                    font: {
                        size: 12
                    }
                }
            },
            y: {
                type: 'logarithmic', // Skala logaritmik agar perbedaan drastis terlihat jelas
                title: {
                    display: true,
                    text: 'Waktu Eksekusi (milidetik)',
                    font: {
                        size: 14,
                        weight: 'bold'
                    }
                },
                ticks: {
                    // Format angka agar lebih mudah dibaca di sumbu Y
                    callback: function(value, index, values) {
                        if (value >= 1000) return (value/1000) + 's';
                        if (value >= 1) return value + 'ms';
                        if (value >= 0.001) return (value*1000) + 'μs';
                        return value;
                    },
                    font: {
                        size: 12
                    }
                },
                min: 0.001,
                max: 10000
            },
        },
    };

    // Hitung statistik untuk ditampilkan
    const recursiveStats = analysisData.recursive.length > 0 ? {
        maxTime: Math.max(...analysisData.recursive.map(d => d.time)),
        minTime: Math.min(...analysisData.recursive.map(d => d.time)),
        avgTime: analysisData.recursive.reduce((sum, d) => sum + d.time, 0) / analysisData.recursive.length
    } : null;

    const iterativeStats = analysisData.iterative.length > 0 ? {
        maxTime: Math.max(...analysisData.iterative.map(d => d.time)),
        minTime: Math.min(...analysisData.iterative.map(d => d.time)),
        avgTime: analysisData.iterative.reduce((sum, d) => sum + d.time, 0) / analysisData.iterative.length
    } : null;

    return (
        <div>
            {/* Grafik perbandingan performa */}
            <div style={{height: '450px', position: 'relative', marginBottom: '2rem'}}>
                <Line options={options} data={data} />
            </div>
            
            {/* Statistik Performa */}
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem'}}>
                {/* Statistik algoritma rekursif */}
                <div style={{padding: '1.5rem', backgroundColor: 'rgba(220, 53, 69, 0.05)', borderRadius: '8px', borderLeft: '4px solid rgb(220, 53, 69)'}}>
                    <h4 style={{margin: '0 0 1rem 0', color: 'rgb(220, 53, 69)'}}>Rekursif (Brute-Force)</h4>
                    {recursiveStats ? (
                        <>
                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                                <div>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem'}}><strong>Waktu Maks:</strong> {recursiveStats.maxTime.toFixed(4)} ms</p>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem'}}><strong>Waktu Min:</strong> {recursiveStats.minTime.toFixed(4)} ms</p>
                                </div>
                                <div>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem'}}><strong>Waktu Rata-rata:</strong> {recursiveStats.avgTime.toFixed(4)} ms</p>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem'}}><strong>Kompleksitas:</strong> O(2<sup>n</sup>)</p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Tidak ada data tersedia</p>
                    )}
                </div>
                
                {/* Statistik algoritma iteratif */}
                <div style={{padding: '1.5rem', backgroundColor: 'rgb(13, 110, 253)', borderRadius: '8px', borderLeft: '4px solid rgb(13, 110, 253)'}}>
                    <h4 style={{margin: '0 0 1rem 0', color: 'white'}}>Iteratif (Dynamic Programming)</h4>
                    {iterativeStats ? (
                        <>
                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                                <div>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem', color: 'white'}}><strong>Waktu Maks:</strong> {iterativeStats.maxTime.toFixed(4)} ms</p>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem', color: 'white'}}><strong>Waktu Min:</strong> {iterativeStats.minTime.toFixed(4)} ms</p>
                                </div>
                                <div>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem', color: 'white'}}><strong>Waktu Rata-rata:</strong> {iterativeStats.avgTime.toFixed(4)} ms</p>
                                    <p style={{margin: '0.5rem 0', fontSize: '0.9rem', color: 'white'}}><strong>Kompleksitas:</strong> O(n×W)</p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <p style={{fontSize: '0.9rem', color: 'white'}}>Tidak ada data tersedia</p>
                    )}
                </div>
            </div>
            
            {/* Kesimpulan perbandingan algoritma */}
            <div style={{marginTop: '2rem', padding: '1.5rem', backgroundColor: 'rgba(32, 201, 151, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--primary-accent)'}}>
                <h4 style={{margin: '0 0 1rem 0'}}>Kesimpulan Perbandingan Algoritma</h4>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
                    <div>
                        <h5 style={{color: 'rgb(220, 53, 69)', margin: '0 0 0.5rem 0'}}>Rekursif (Brute-Force)</h5>
                        <ul style={{fontSize: '0.9rem', paddingLeft: '1.2rem'}}>
                            <li>Waktu eksekusi meningkat secara eksponensial</li>
                            <li>Cocok untuk input kecil (n &lt; 25)</li>
                            <li>Tidak praktis untuk input besar</li>
                        </ul>
                    </div>
                    <div>
                        <h5 style={{color: 'rgb(13, 110, 253)', margin: '0 0 0.5rem 0'}}>Iteratif (Dynamic Programming)</h5>
                        <ul style={{fontSize: '0.9rem', paddingLeft: '1.2rem'}}>
                            <li>Waktu eksekusi meningkat secara polinomial</li>
                            <li>Praktis untuk input besar</li>
                            <li>Lebih efisien dalam penggunaan memori</li>
                        </ul>
                    </div>
                </div>
                <p style={{marginTop: '1rem', fontSize: '0.95rem', fontStyle: 'italic'}}>
                    <strong>Kesimpulan:</strong> Untuk optimasi portofolio investasi dengan jumlah aset yang signifikan, 
                    pendekatan iteratif (Dynamic Programming) jauh lebih unggul dalam hal performa dibandingkan 
                    pendekatan rekursif (Brute-Force).
                </p>
            </div>
        </div>
    );
};

export default AnalysisChart;