let daftarPendaftar = [];
let counter = 1;

// Fungsi generate kode pendaftaran
function generateKode() {
    let noUrut = String(counter).padStart(3, '0');
    let bulan = new Date().getMonth() + 1;
    let tahun = new Date().getFullYear();
    return `PMB-${tahun}${bulan}-${noUrut}`;
}

// Update preview kode
function updateKodePreview() {
    document.getElementById("kode").value = generateKode();
}

// Fungsi tambah pendaftar
function tambahPendaftar() {
    // Ambil nilai dari form
    let nama = document.getElementById("nama").value.trim();
    let jk = document.getElementById("jk").value;
    let ttl = document.getElementById("ttl").value.trim();
    let asalSekolah = document.getElementById("asal_sekolah").value.trim();
    let pekerjaanOrtu = document.getElementById("pekerjaan_ortu").value.trim();
    let mat = parseFloat(document.getElementById("mat").value);
    let bindo = parseFloat(document.getElementById("bindo").value);
    let umum = parseFloat(document.getElementById("umum").value);

    // Validasi
    if (!nama) {
        alert("⚠️ Nama pendaftar harus diisi!");
        return;
    }
    if (!jk) {
        alert("⚠️ Pilih jenis kelamin!");
        return;
    }
    if (isNaN(mat) || isNaN(bindo) || isNaN(umum)) {
        alert("⚠️ Semua nilai tes harus diisi dengan angka 0-100!");
        return;
    }
    if (mat < 0 || mat > 100 || bindo < 0 || bindo > 100 || umum < 0 || umum > 100) {
        alert("⚠️ Nilai tes harus antara 0-100!");
        return;
    }

    // Generate kode pendaftaran
    let kode = generateKode();

    // Hitung rata-rata
    let rata = (mat + bindo + umum) / 3;

    // Tentukan keterangan
    let keterangan = "";
    if (rata >= 70) {
        keterangan = "LULUS";
    } else if (rata >= 60) {
        keterangan = "CADANGAN";
    } else {
        keterangan = "TIDAK LULUS";
    }

    // Simpan data
    daftarPendaftar.push({
        no: counter,
        kode: kode,
        nama: nama,
        jk: jk === 'L' ? 'L' : 'P',
        ttl: ttl || '-',
        asalSekolah: asalSekolah || '-',
        pekerjaanOrtu: pekerjaanOrtu || '-',
        mat: mat,
        bindo: bindo,
        umum: umum,
        rata: rata.toFixed(2),
        keterangan: keterangan
    });

    counter++;
    
    // Update tampilan
    tampilkanTabel();
    updateJumlahData();
    tampilkanStatistikFooter();
    
    // Reset form setelah simpan
    resetFormFields();
    
    // Tampilkan pesan sukses
    alert(`✅ Data berhasil disimpan!\n\n📌 Kode Pendaftaran: ${kode}\n👤 Nama: ${nama}\n📊 Rata-rata: ${rata.toFixed(2)}\n🏷️ Status: ${keterangan}`);
}

// Tampilkan data ke tabel
function tampilkanTabel() {
    let tbody = document.querySelector("#tabelData tbody");
    tbody.innerHTML = "";

    if (daftarPendaftar.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" style="text-align: center;">📭 Belum ada data pendaftar</td></tr>';
        return;
    }

    for (let p of daftarPendaftar) {
        let statusClass = "";
        let statusText = "";
        
        if (p.keterangan === 'LULUS') {
            statusClass = 'status-lulus';
            statusText = 'LULUS';
        } else if (p.keterangan === 'CADANGAN') {
            statusClass = 'status-cadangan';
            statusText = 'CADANGAN';
        } else {
            statusClass = 'status-tidak-lulus';
            statusText = 'TIDAK LULUS';
        }
        
        let row = `
            <tr>
                <td>${p.no}</td>
                <td>${p.kode}</td>
                <td>${p.nama}</td>
                <td>${p.jk}</td>
                <td>${p.ttl}</td>
                <td>${p.asalSekolah}</td>
                <td>${p.pekerjaanOrtu}</td>
                <td>${p.mat}</td>
                <td>${p.bindo}</td>
                <td>${p.umum}</td>
                <td><strong>${p.rata}</strong></td>
                <td><span class="${statusClass}">${statusText}</span></td>
            </tr>
        `;
        tbody.innerHTML += row;
    }
}

// Update jumlah input data
function updateJumlahData() {
    document.getElementById("jumlahData").innerText = daftarPendaftar.length;
}

// Tampilkan statistik footer (Jumlah Pendaftar, Lulus, Cadangan, Tidak Lulus)
function tampilkanStatistikFooter() {
    let total = daftarPendaftar.length;
    let lulus = daftarPendaftar.filter(p => p.keterangan === "LULUS").length;
    let cadangan = daftarPendaftar.filter(p => p.keterangan === "CADANGAN").length;
    let tidakLulus = daftarPendaftar.filter(p => p.keterangan === "TIDAK LULUS").length;
    
    let footerStats = document.getElementById("footerStats");
    
    if (total === 0) {
        footerStats.classList.add("hide");
        return;
    }
    
    footerStats.classList.remove("hide");
    footerStats.innerHTML = `
        <div class="stat-item total">
            <h4>📊 JUMLAH PENDAFTAR</h4>
            <div class="stat-number">${total}</div>
        </div>
        <div class="stat-item lulus">
            <h4>✅ LULUS</h4>
            <div class="stat-number">${lulus}</div>
        </div>
        <div class="stat-item cadangan">
            <h4>⚠️ CADANGAN</h4>
            <div class="stat-number">${cadangan}</div>
        </div>
        <div class="stat-item tidak-lulus">
            <h4>❌ TIDAK LULUS</h4>
            <div class="stat-number">${tidakLulus}</div>
        </div>
    `;
}

// Reset semua field form
function resetForm() {
    resetFormFields();
    alert("🔄 Form telah direset!");
}

function resetFormFields() {
    document.getElementById("formPendaftaran").reset();
    document.getElementById("jk").value = "";
    document.getElementById("kode").value = generateKode();
}

// Event listener untuk update kode preview
document.getElementById("nama").addEventListener("input", function() {
    if (this.value) {
        updateKodePreview();
    }
});

// Inisialisasi awal
updateKodePreview();
updateJumlahData();