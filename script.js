// Mengambil tombol login dan buka rekening
const btnLogin = document.getElementById('btnLogin');
const btnBukaRekening = document.getElementById('btnBukaRekening');
const btnLayanan = document.getElementById('btnLayanan');

// Event untuk tombol E-Banking
btnLogin.addEventListener('click', function() {
    alert('Mengalihkan Anda ke halaman login aman E-Banking Bank Mandiri Sejahtera...');
});

// Event untuk tombol Buka Rekening
btnBukaRekening.addEventListener('click', function() {
    alert('Formulir Pembukaan Rekening Online sedang disiapkan. Harap siapkan KTP Anda.');
});

// Event untuk tombol Hubungi Kami
btnLayanan.addEventListener('click', function() {
    alert('Layanan Customer Service kami aktif 24 jam. Silakan hubungi Call Center di 1500-XXX.');
});
