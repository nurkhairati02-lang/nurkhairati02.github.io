// Data Destinasi Wisata
const dataDestinasi = [
    {
        id: 1,
        nama: "Pantai Kuta",
        lokasi: "Bali",
        kategori: "pantai",
        deskripsi: "Pantai dengan pasir putih yang terkenal dengan sunset yang indah. Cocok untuk surfing dan bersantai.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%2387CEEB' width='400' height='300'/%3E%3Ccircle cx='350' cy='50' r='40' fill='%23FFD700'/%3E%3Cpath fill='%23F4A460' d='M0 200 Q100 180 200 200 T400 200 V300 H0 Z'/%3E%3Cpath fill='%231E90FF' d='M0 160 Q100 150 200 160 T400 160 V200 H0 Z' opacity='0.5'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='30' fill='white' text-anchor='middle' font-weight='bold'%3EPantai Kuta%3C/text%3E%3C/svg%3E",
        tiketMasuk: 25000,
        biayaPerjalanan: 150000,
        rating: 4.8,
        fasilitas: ["Toilet", "Tempat Parkir", "Restoran", "Penyewaan Surfboard"]
    },
    {
        id: 2,
        nama: "Gunung Bromo",
        lokasi: "Jawa Timur",
        kategori: "gunung",
        deskripsi: "Gunung berapi aktif dengan pemandangan sunrise spektakuler. Terkenal dengan lautan pasirnya yang luas.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234169E1' width='400' height='300'/%3E%3Cpath fill='%238B4513' d='M0 200 L100 100 L200 150 L300 80 L400 180 V300 H0 Z'/%3E%3Cpath fill='%23D2691E' d='M100 100 L150 120 L120 200 L80 200 Z'/%3E%3Cpath fill='%23A0522D' d='M200 150 L250 160 L230 200 L170 200 Z'/%3E%3Ccircle cx='350' cy='60' r='50' fill='%23FFA500' opacity='0.8'/%3E%3Ctext x='200' y='250' font-family='Arial' font-size='28' fill='white' text-anchor='middle' font-weight='bold'%3EGunung Bromo%3C/text%3E%3C/svg%3E",
        tiketMasuk: 35000,
        biayaPerjalanan: 200000,
        rating: 4.9,
        fasilitas: ["Jeep Tour", "Guide", "Warung Makan", "Area Camping"]
    },
    {
        id: 3,
        nama: "Candi Borobudur",
        lokasi: "Yogyakarta",
        kategori: "budaya",
        deskripsi: "Candi Buddha terbesar di dunia dengan arsitektur megah. Situs warisan dunia UNESCO.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23F0E68C' width='400' height='300'/%3E%3Crect fill='%238B7355' x='150' y='180' width='100' height='120'/%3E%3Cpath fill='%23A0826D' d='M150 180 L200 120 L250 180 Z'/%3E%3Crect fill='%236B5344' x='170' y='200' width='60' height='100'/%3E%3Crect fill='%238B7355' x='100' y='220' width='80' height='80'/%3E%3Crect fill='%238B7355' x='220' y='220' width='80' height='80'/%3E%3Ccircle cx='200' cy='80' r='15' fill='%23DAA520'/%3E%3Ctext x='200' y='280' font-family='Arial' font-size='24' fill='%23654321' text-anchor='middle' font-weight='bold'%3EBorobudur%3C/text%3E%3C/svg%3E",
        tiketMasuk: 50000,
        biayaPerjalanan: 100000,
        rating: 4.9,
        fasilitas: ["Museum", "Tour Guide", "Souvenir Shop", "Food Court"]
    },
    {
        id: 4,
        nama: "Raja Ampat",
        lokasi: "Papua Barat",
        kategori: "pantai",
        deskripsi: "Surga diving dengan keanekaragaman hayati laut terkaya di dunia. Pemandangan pulau karang yang menakjubkan.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%230077BE' width='400' height='300'/%3E%3Cellipse cx='100' cy='180' rx='60' ry='40' fill='%232E8B57'/%3E%3Cellipse cx='250' cy='200' rx='70' ry='50' fill='%23228B22'/%3E%3Cellipse cx='350' cy='190' rx='50' ry='35' fill='%233CB371'/%3E%3Cpath fill='%2300CED1' d='M0 220 Q100 210 200 220 T400 220 V300 H0 Z' opacity='0.6'/%3E%3Ccircle cx='50' cy='50' r='30' fill='%23FFD700'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='28' fill='white' text-anchor='middle' font-weight='bold'%3ERaja Ampat%3C/text%3E%3C/svg%3E",
        tiketMasuk: 1000000,
        biayaPerjalanan: 3000000,
        rating: 5.0,
        fasilitas: ["Diving Center", "Homestay", "Boat Rental", "Snorkeling"]
    },
    {
        id: 5,
        nama: "Danau Toba",
        lokasi: "Sumatera Utara",
        kategori: "gunung",
        deskripsi: "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya. Udara sejuk dan pemandangan menawan.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234682B4' width='400' height='300'/%3E%3Cellipse cx='200' cy='180' rx='150' ry='80' fill='%235F9EA0'/%3E%3Cellipse cx='200' cy='160' rx='60' ry='40' fill='%2332CD32'/%3E%3Cpath fill='%236B8E23' d='M0 250 Q100 230 200 250 T400 250 V300 H0 Z'/%3E%3Ccircle cx='350' cy='60' r='35' fill='%23FFFF00' opacity='0.7'/%3E%3Ctext x='200' y='140' font-family='Arial' font-size='26' fill='white' text-anchor='middle' font-weight='bold'%3EDanau Toba%3C/text%3E%3C/svg%3E",
        tiketMasuk: 20000,
        biayaPerjalanan: 180000,
        rating: 4.7,
        fasilitas: ["Hotel", "Restoran", "Ferry", "Sepeda Motor Rental"]
    },
    {
        id: 6,
        nama: "Taman Mini Indonesia Indah",
        lokasi: "Jakarta",
        kategori: "budaya",
        deskripsi: "Miniatur kebudayaan Indonesia dengan anjungan dari 34 provinsi. Lengkap dengan museum dan taman.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%2387CEEB' width='400' height='300'/%3E%3Crect fill='%23CD853F' x='50' y='150' width='60' height='100'/%3E%3Cpath fill='%23FF6347' d='M50 150 L80 100 L110 150 Z'/%3E%3Crect fill='%23DEB887' x='150' y='160' width='50' height='90'/%3E%3Cpath fill='%23FF4500' d='M150 160 L175 120 L200 160 Z'/%3E%3Crect fill='%23BC8F8F' x='250' y='140' width='70' height='110'/%3E%3Cpath fill='%23DC143C' d='M250 140 L285 90 L320 140 Z'/%3E%3Cellipse cx='200' cy='270' rx='80' ry='20' fill='%234169E1'/%3E%3Ctext x='200' y='50' font-family='Arial' font-size='22' fill='%23333' text-anchor='middle' font-weight='bold'%3ETaman Mini%3C/text%3E%3C/svg%3E",
        tiketMasuk: 15000,
        biayaPerjalanan: 50000,
        rating: 4.5,
        fasilitas: ["Museum", "Taman", "Playground", "Food Court", "Souvenir"]
    },
    {
        id: 7,
        nama: "Kawah Ijen",
        lokasi: "Jawa Timur",
        kategori: "gunung",
        deskripsi: "Gunung berapi dengan fenomena blue fire yang langka. Danau kawah berwarna tosca yang indah.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%232F4F4F' width='400' height='300'/%3E%3Cpath fill='%23696969' d='M0 200 L150 120 L250 160 L400 140 V300 H0 Z'/%3E%3Cellipse cx='200' cy='180' rx='80' ry='30' fill='%2340E0D0'/%3E%3Cpath fill='%2300CED1' d='M180 180 Q200 160 220 180' opacity='0.6'/%3E%3Ccircle cx='350' cy='50' r='30' fill='%23FFD700' opacity='0.5'/%3E%3Cpath fill='%2300BFFF' d='M190 185 L195 170 L200 185 Z' opacity='0.8'/%3E%3Ctext x='200' y='250' font-family='Arial' font-size='26' fill='%2300FFFF' text-anchor='middle' font-weight='bold'%3EKawah Ijen%3C/text%3E%3C/svg%3E",
        tiketMasuk: 15000,
        biayaPerjalanan: 150000,
        rating: 4.8,
        fasilitas: ["Guide", "Masker Gas", "Warung", "Homestay"]
    },
    {
        id: 8,
        nama: "Kota Tua Jakarta",
        lokasi: "Jakarta",
        kategori: "kota",
        deskripsi: "Kawasan bersejarah dengan bangunan kolonial Belanda. Museum dan cafe aesthetic.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23F5DEB3' width='400' height='300'/%3E%3Crect fill='%23D2691E' x='50' y='100' width='80' height='150'/%3E%3Crect fill='%23A0522D' x='70' y='120' width='20' height='30'/%3E%3Crect fill='%23A0522D' x='95' y='120' width='20' height='30'/%3E%3Crect fill='%23CD853F' x='180' y='120' width='90' height='130'/%3E%3Crect fill='%238B4513' x='200' y='140' width='25' height='35'/%3E%3Crect fill='%238B4513' x='230' y='140' width='25' height='35'/%3E%3Crect fill='%23BC8F8F' x='300' y='90' width='70' height='160'/%3E%3Crect fill='%23DEB887' x='80' y='250' width='240' height='50'/%3E%3Ctext x='200' y='60' font-family='Arial' font-size='24' fill='%23654321' text-anchor='middle' font-weight='bold'%3EKota Tua%3C/text%3E%3C/svg%3E",
        tiketMasuk: 10000,
        biayaPerjalanan: 30000,
        rating: 4.4,
        fasilitas: ["Museum Fatahillah", "Cafe", "Sepeda Ontel", "Fotografi"]
    },
    {
        id: 9,
        nama: "Pantai Pink",
        lokasi: "Lombok, NTB",
        kategori: "pantai",
        deskripsi: "Pantai unik dengan pasir berwarna pink. Air laut jernih dengan terumbu karang indah.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%2387CEEB' width='400' height='300'/%3E%3Ccircle cx='350' cy='50' r='40' fill='%23FFD700'/%3E%3Cpath fill='%23FFB6C1' d='M0 200 Q100 185 200 200 T400 200 V300 H0 Z'/%3E%3Cpath fill='%231E90FF' d='M0 160 Q100 150 200 160 T400 160 V200 H0 Z' opacity='0.5'/%3E%3Cellipse cx='100' cy='230' rx='30' ry='10' fill='%23FFC0CB'/%3E%3Cellipse cx='300' cy='240' rx='40' ry='12' fill='%23FFB6C1'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='28' fill='white' text-anchor='middle' font-weight='bold'%3EPantai Pink%3C/text%3E%3C/svg%3E",
        tiketMasuk: 20000,
        biayaPerjalanan: 170000,
        rating: 4.7,
        fasilitas: ["Snorkeling", "Gazebo", "Warung", "Parkir"]
    },
    {
        id: 10,
        nama: "Malioboro",
        lokasi: "Yogyakarta",
        kategori: "kota",
        deskripsi: "Jalan legendaris pusat belanja dan kuliner Yogyakarta. Wisata malam yang meriah.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23FFE4B5' width='400' height='300'/%3E%3Crect fill='%23DEB887' x='50' y='180' width='60' height='100'/%3E%3Crect fill='%23D2691E' x='140' y='170' width='70' height='110'/%3E%3Crect fill='%23CD853F' x='240' y='185' width='65' height='95'/%3E%3Crect fill='%23BC8F8F' x='330' y='175' width='55' height='105'/%3E%3Crect fill='%23696969' x='0' y='280' width='400' height='20'/%3E%3Cpath fill='%23FF6347' d='M60 170 L80 150 L100 170 Z'/%3E%3Cpath fill='%23FF4500' d='M150 160 L175 135 L200 160 Z'/%3E%3Ctext x='200' y='80' font-family='Arial' font-size='32' fill='%238B4513' text-anchor='middle' font-weight='bold'%3EMalioboro%3C/text%3E%3C/svg%3E",
        tiketMasuk: 0,
        biayaPerjalanan: 40000,
        rating: 4.6,
        fasilitas: ["Shopping", "Kuliner", "Andong", "Street Photography"]
    },
    {
        id: 11,
        nama: "Labuan Bajo",
        lokasi: "NTT",
        kategori: "pantai",
        deskripsi: "Gerbang menuju Pulau Komodo. Pantai cantik dan spot diving terbaik di Indonesia.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%230077BE' width='400' height='300'/%3E%3Cellipse cx='80' cy='200' rx='60' ry='40' fill='%233CB371'/%3E%3Cellipse cx='200' cy='210' rx='70' ry='45' fill='%232E8B57'/%3E%3Cellipse cx='320' cy='195' rx='55' ry='35' fill='%23228B22'/%3E%3Cpath fill='%2300CED1' d='M0 230 Q100 220 200 230 T400 230 V300 H0 Z' opacity='0.6'/%3E%3Cpath fill='%23F4A460' d='M350 240 L380 250 L370 260 Z'/%3E%3Ccircle cx='50' cy='50' r='35' fill='%23FFD700'/%3E%3Ctext x='200' y='140' font-family='Arial' font-size='26' fill='white' text-anchor='middle' font-weight='bold'%3ELabuan Bajo%3C/text%3E%3C/svg%3E",
        tiketMasuk: 150000,
        biayaPerjalanan: 500000,
        rating: 4.9,
        fasilitas: ["Boat Tour", "Diving", "Hotel", "Restaurant"]
    },
    {
        id: 12,
        nama: "Prambanan",
        lokasi: "Yogyakarta",
        kategori: "budaya",
        deskripsi: "Kompleks candi Hindu terbesar di Indonesia. Arsitektur megah dengan relief Ramayana.",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23F0E68C' width='400' height='300'/%3E%3Cpath fill='%238B7355' d='M100 250 L120 150 L140 250 Z'/%3E%3Cpath fill='%23A0826D' d='M180 250 L200 120 L220 250 Z'/%3E%3Cpath fill='%238B7355' d='M260 250 L280 140 L300 250 Z'/%3E%3Crect fill='%236B5344' x='190' y='100' width='20' height='150'/%3E%3Ctriangle fill='%23DAA520' points='200,80 190,100 210,100'/%3E%3Cellipse cx='200' cy='270' rx='150' ry='20' fill='%239ACD32'/%3E%3Ctext x='200' y='50' font-family='Arial' font-size='28' fill='%23654321' text-anchor='middle' font-weight='bold'%3EPrambanan%3C/text%3E%3C/svg%3E",
        tiketMasuk: 50000,
        biayaPerjalanan: 80000,
        rating: 4.8,
        fasilitas: ["Museum", "Ramayana Ballet", "Guide", "Souvenir"]
    }
];

// Menyimpan data pemesanan
let dataPemesanan = [];

// Load data dari localStorage
window.addEventListener('DOMContentLoaded', function() {
    loadPemesananFromStorage();
    renderDestinasi(dataDestinasi);
    populateDestinasiSelect();
    setMinDate();
    renderRiwayatPemesanan();
});

// Render destinasi ke grid
function renderDestinasi(data) {
    const grid = document.getElementById('destinasiGrid');
    grid.innerHTML = '';

    if (data.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <h3>🔍 Destinasi tidak ditemukan</h3>
                <p>Coba kata kunci lain atau filter yang berbeda</p>
            </div>
        `;
        return;
    }

    data.forEach(destinasi => {
        const card = createDestinasiCard(destinasi);
        grid.appendChild(card);
    });
}

// Membuat card destinasi
function createDestinasiCard(destinasi) {
    const card = document.createElement('div');
    card.className = 'destinasi-card';
    card.setAttribute('data-kategori', destinasi.kategori);

    const totalHarga = destinasi.tiketMasuk + destinasi.biayaPerjalanan;

    card.innerHTML = `
        <img src="${destinasi.image}" alt="${destinasi.nama}" class="destinasi-image">
        <div class="destinasi-content">
            <div class="destinasi-header">
                <div>
                    <h3 class="destinasi-title">${destinasi.nama}</h3>
                    <p class="destinasi-lokasi">📍 ${destinasi.lokasi}</p>
                </div>
                <span class="destinasi-kategori">${destinasi.kategori}</span>
            </div>
            <p class="destinasi-deskripsi">${destinasi.deskripsi}</p>
            
            <div class="destinasi-pricing">
                <div class="price-item">
                    <span>🎫 Tiket Masuk:</span>
                    <span>Rp ${formatRupiah(destinasi.tiketMasuk)}</span>
                </div>
                <div class="price-item">
                    <span>🚗 Biaya Perjalanan:</span>
                    <span>Rp ${formatRupiah(destinasi.biayaPerjalanan)}</span>
                </div>
                <div class="total-price">
                    <div class="price-item">
                        <span>Total:</span>
                        <span>Rp ${formatRupiah(totalHarga)}</span>
                    </div>
                </div>
            </div>
            
            <div class="destinasi-actions">
                <button class="btn btn-primary" onclick="showDetail(${destinasi.id})">
                    Lihat Detail
                </button>
            </div>
        </div>
    `;

    return card;
}

// Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID').format(angka);
}

// Filter destinasi berdasarkan kategori
function filterDestinasi(kategori) {
    // Update active button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filter data
    let filtered;
    if (kategori === 'semua') {
        filtered = dataDestinasi;
    }  else {
        filtered = dataDestinasi.filter(d => d.kategori === kategori);
    }

    renderDestinasi(filtered);
}

// Search destinasi
function searchDestinasi() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = dataDestinasi.filter(d => 
        d.nama.toLowerCase().includes(searchTerm) ||
        d.lokasi.toLowerCase().includes(searchTerm) ||
        d.deskripsi.toLowerCase().includes(searchTerm)
    );

    renderDestinasi(filtered);
}

// Show detail modal
function showDetail(id) {
    const destinasi = dataDestinasi.find(d => d.id === id);
    if (!destinasi) return;

    const modal = document.getElementById('modalDetail');
    const modalBody = document.getElementById('modalBody');

    const totalHarga = destinasi.tiketMasuk + destinasi.biayaPerjalanan;

    modalBody.innerHTML = `
        <img src="${destinasi.image}" alt="${destinasi.nama}" class="modal-image">
        <div class="modal-body-content">
            <h2 style="color: #1e3c72; margin-bottom: 10px;">${destinasi.nama}</h2>
            <p style="color: #666; margin-bottom: 20px;">📍 ${destinasi.lokasi}</p>
            
            <div style="margin-bottom: 20px;">
                <span class="destinasi-kategori">${destinasi.kategori}</span>
                <span style="margin-left: 10px;">⭐ ${destinasi.rating}/5.0</span>
            </div>
            
            <h3 style="color: #1e3c72; margin: 20px 0 10px;">Deskripsi</h3>
            <p style="line-height: 1.8;">${destinasi.deskripsi}</p>
            
            <h3 style="color: #1e3c72; margin: 20px 0 10px;">💰 Rincian Harga</h3>
            <div class="destinasi-pricing">
                <div class="price-item">
                    <span>🎫 Tiket Masuk:</span>
                    <span>Rp ${formatRupiah(destinasi.tiketMasuk)}</span>
                </div>
                <div class="price-item">
                    <span>🚗 Biaya Perjalanan:</span>
                    <span>Rp ${formatRupiah(destinasi.biayaPerjalanan)}</span>
                </div>
                <div class="total-price">
                    <div class="price-item">
                        <span><strong>Total:</strong></span>
                        <span><strong>Rp ${formatRupiah(totalHarga)}</strong></span>
                    </div>
                </div>
            </div>
            
            <h3 style="color: #1e3c72; margin: 20px 0 10px;">🏨 Fasilitas</h3>
            <ul style="list-style: none; padding: 0;">
                ${destinasi.fasilitas.map(f => `<li style="padding: 5px 0;">✅ ${f}</li>`).join('')}
            </ul>
            
            <button class="btn btn-primary btn-block" onclick="pesanSekarang(${destinasi.id})">
                📝 Pesan Destinasi Ini
            </button>
        </div>
    `;

    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('modalDetail').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('modalDetail');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Pesan sekarang dari modal
function pesanSekarang(id) {
    closeModal();
    scrollToSection('pemesanan');
    
    // Set destinasi di form
    const select = document.getElementById('destinasiPilihan');
    select.value = id;
    updateHargaPemesanan();
}

// Populate select destinasi
function populateDestinasiSelect() {
    const select = document.getElementById('destinasiPilihan');
    
    dataDestinasi.forEach(destinasi => {
        const option = document.createElement('option');
        option.value = destinasi.id;
        option.textContent = `${destinasi.nama} - ${destinasi.lokasi}`;
        select.appendChild(option);
    });
}

// Update harga pemesanan
function updateHargaPemesanan() {
    const destinasiId = parseInt(document.getElementById('destinasiPilihan').value);
    const jumlahPeserta = parseInt(document.getElementById('jumlahPeserta').value) || 1;
    const paketWisata = document.getElementById('paketWisata').value;

    if (!destinasiId) {
        resetHarga();
        return;
    }

    const destinasi = dataDestinasi.find(d => d.id === destinasiId);
    if (!destinasi) return;

    // Hitung biaya berdasarkan paket
    let biayaTiket = destinasi.tiketMasuk * jumlahPeserta;
    let biayaPerjalanan = destinasi.biayaPerjalanan * jumlahPeserta;
    let biayaTambahan = 0;

    switch(paketWisata) {
        case 'hemat':
            biayaPerjalanan = 0; // Hanya tiket
            break;
        case 'standar':
            // Default: tiket + perjalanan
            break;
        case 'premium':
            biayaTambahan = 500000 * jumlahPeserta; // Tour guide + makan + dokumentasi
            break;
    }

    const totalBiaya = biayaTiket + biayaPerjalanan + biayaTambahan;

    // Update tampilan
    document.getElementById('biayaTiket').textContent = `Rp ${formatRupiah(biayaTiket)}`;
    document.getElementById('biayaPerjalanan').textContent = `Rp ${formatRupiah(biayaPerjalanan)}`;
    document.getElementById('biayaTambahan').textContent = `Rp ${formatRupiah(biayaTambahan)}`;
    document.getElementById('totalBiaya').textContent = `Rp ${formatRupiah(totalBiaya)}`;
}

// Reset harga
function resetHarga() {
    document.getElementById('biayaTiket').textContent = 'Rp 0';
    document.getElementById('biayaPerjalanan').textContent = 'Rp 0';
    document.getElementById('biayaTambahan').textContent = 'Rp 0';
    document.getElementById('totalBiaya').textContent = 'Rp 0';
}

// Set minimum date untuk input tanggal
function setMinDate() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const dateInput = document.getElementById('tanggalKunjungan');
    dateInput.min = tomorrow.toISOString().split('T')[0];
}

// Submit form pemesanan
document.getElementById('formPemesanan').addEventListener('submit', function(e) {
    e.preventDefault();

    const destinasiId = parseInt(document.getElementById('destinasiPilihan').value);
    const destinasi = dataDestinasi.find(d => d.id === destinasiId);

    const pemesanan = {
        id: Date.now(),
        nama: document.getElementById('namaPemesan').value,
        email: document.getElementById('emailPemesan').value,
        telepon: document.getElementById('teleponPemesan').value,
        destinasi: destinasi.nama,
        lokasi: destinasi.lokasi,
        jumlahPeserta: parseInt(document.getElementById('jumlahPeserta').value),
        tanggalKunjungan: document.getElementById('tanggalKunjungan').value,
        paketWisata: document.getElementById('paketWisata').value,
        totalBiaya: document.getElementById('totalBiaya').textContent,
        status: 'Menunggu Konfirmasi',
        tanggalPesan: new Date().toLocaleDateString('id-ID')
    };

    dataPemesanan.push(pemesanan);
    savePemesananToStorage();

    alert(`✅ Pemesanan berhasil!\n\nNama: ${pemesanan.nama}\nDestinasi: ${pemesanan.destinasi}\nTotal: ${pemesanan.totalBiaya}\n\nKami akan menghubungi Anda segera untuk konfirmasi.`);

    // Reset form
    document.getElementById('formPemesanan').reset();
    resetHarga();

    // Render riwayat
    renderRiwayatPemesanan();

    // Scroll ke riwayat
    scrollToSection('riwayat');
});

// Render riwayat pemesanan
function renderRiwayatPemesanan() {
    const container = document.getElementById('riwayatPemesanan');
    
    if (dataPemesanan.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <h3>📋 Belum ada pemesanan</h3>
                <p>Pemesanan Anda akan muncul di sini</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';
    
    // Tampilkan dari yang terbaru
    const sortedPemesanan = [...dataPemesanan].reverse();
    
    sortedPemesanan.forEach(pesanan => {
        const card = document.createElement('div');
        card.className = 'riwayat-card';
        
        card.innerHTML = `
            <h4>🏝️ ${pesanan.destinasi}</h4>
            <p class="riwayat-info"><strong>Nama:</strong> ${pesanan.nama}</p>
            <p class="riwayat-info"><strong>Lokasi:</strong> ${pesanan.lokasi}</p>
            <p class="riwayat-info"><strong>Tanggal Kunjungan:</strong> ${new Date(pesanan.tanggalKunjungan).toLocaleDateString('id-ID', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'})}</p>
            <p class="riwayat-info"><strong>Jumlah Peserta:</strong> ${pesanan.jumlahPeserta} orang</p>
            <p class="riwayat-info"><strong>Paket:</strong> ${pesanan.paketWisata.charAt(0).toUpperCase() + pesanan.paketWisata.slice(1)}</p>
            <p class="riwayat-info"><strong>Total Biaya:</strong> ${pesanan.totalBiaya}</p>
            <p class="riwayat-info"><strong>Tanggal Pesan:</strong> ${pesanan.tanggalPesan}</p>
            <span class="status-badge status-menunggu">${pesanan.status}</span>
        `;
        
        container.appendChild(card);
    });
}

// Save dan load dari localStorage
function savePemesananToStorage() {
    localStorage.setItem('dataPemesananWisata', JSON.stringify(dataPemesanan));
}

function loadPemesananFromStorage() {
    const data = localStorage.getItem('dataPemesananWisata');
    if (data) {
        dataPemesanan = JSON.parse(data);
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Jika tidak ada id, scroll ke class
        const sectionClass = document.querySelector('.' + sectionId + '-section');
        if (sectionClass) {
            sectionClass.scrollIntoView({ behavior: 'smooth' });
        }
    }
}