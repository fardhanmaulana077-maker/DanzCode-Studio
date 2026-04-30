// Fungsi biar pas kartu diklik, form otomatis terisi
function selectPackage(packageName) {
    const paketSelect = document.getElementById('paket');
    paketSelect.value = packageName;
    
    // Smooth scroll ke form
    document.querySelector('.order-form').scrollIntoView({
        behavior: 'smooth'
    });

    // Tambah efek sedikit visual feedback
    console.log("Paket " + packageName + " dipilih! Mantap.");
}

// Fungsi kirim data ke WhatsApp
function sendToWA() {
    const nama = document.getElementById('nama').value;
    const hp = document.getElementById('hp').value;
    const paket = document.getElementById('paket').value;
    const adminWA = "6282254475006"; // Format internasional tanpa '+'

    if (nama === "" || hp === "" || paket === "") {
        alert("Waduh, isi dulu dong datanya biar bisa diproses! 🙏");
        return;
    }

    const pesan = `Halo DanzCode Studio! 👋%0A%0A` +
                  `Kenalin, gue *${nama}*%0A` +
                  `Gue mau order jasa web nih.%0A%0A` +
                  `*Detail Pesanan:*%0A` +
                  `- Paket: ${paket}%0A` +
                  `- No HP: ${hp}%0A%0A` +
                  `Tolong direspon ya, gas bikin web kece! 🔥`;

    const url = `https://api.whatsapp.com/send?phone=${adminWA}&text=${pesan}`;
    
    window.open(url, '_blank');
}