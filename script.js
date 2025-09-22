let barangList = [];
let currentTTM = null;

// tambah barang ke tabel sementara
function tambahBarang() {
  const nama = document.getElementById("namaBarang").value;
  const qty = document.getElementById("qty").value;
  const satuan = document.getElementById("satuan").value;
  const ket = document.getElementById("keterangan").value;

  if (!nama || !qty) {
    alert("Nama barang dan Qty wajib diisi!");
    return;
  }

  barangList.push({ nama, qty, satuan, ket });
  renderTabelBarang();

  // reset input
  document.getElementById("namaBarang").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("keterangan").value = "";
}

// render tabel input sementara
function renderTabelBarang() {
  const tbody = document.querySelector("#tabel-barang tbody");
  tbody.innerHTML = "";
  barangList.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${b.nama}</td>
        <td>${b.qty}</td>
        <td>${b.satuan}</td>
        <td>${b.ket}</td>
        <td><button onclick="hapusBarang(${i})">Hapus</button></td>
      </tr>
    `;
  });
}

function hapusBarang(index) {
  barangList.splice(index, 1);
  renderTabelBarang();
}

// generate TTM
function generateTTM() {
  if (barangList.length === 0) {
    alert("Tambahkan minimal 1 barang dulu!");
    return;
  }

  const divisi = document.getElementById("divisi").value;
  const notes = document.getElementById("notes").value;
  const nomor = "TTM-" + Date.now();

  currentTTM = { nomor, divisi, notes, barang: barangList, tanggal: new Date().toLocaleString() };

  document.getElementById("ttm-number").innerText = nomor;
  JsBarcode("#barcode", nomor, { width: 2, height: 40 });

  document.getElementById("preview-divisi").innerText = divisi;
  document.getElementById("preview-notes").innerText = notes;

  const tbody = document.querySelector("#preview-tabel tbody");
  tbody.innerHTML = "";
  barangList.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${b.nama}</td>
        <td>${b.qty}</td>
        <td>${b.satuan}</td>
        <td>${b.ket}</td>
      </tr>
    `;
  });

  document.getElementById("print-date").innerText = currentTTM.tanggal;

  document.getElementById("preview").classList.remove("hidden");
}

function closePreview() {
  document.getElementById("preview").classList.add("hidden");
}

// simpan ke riwayat
function kirimTTM() {
  if (!currentTTM) return;
  let riwayat = JSON.parse(localStorage.getItem("riwayatTTM")) || [];
  riwayat.push(currentTTM);
  localStorage.setItem("riwayatTTM", JSON.stringify(riwayat));
  alert("TTM berhasil disimpan!");
}

// tampilkan riwayat
function lihatRiwayat() {
  const data = JSON.parse(localStorage.getItem("riwayatTTM")) || [];
  const tbody = document.querySelector("#tabel-riwayat tbody");
  tbody.innerHTML = "";
  data.forEach((d, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${d.nomor}</td>
        <td>${d.divisi}</td>
        <td>${d.tanggal}</td>
        <td><button onclick="detailRiwayat(${i})">Detail</button></td>
      </tr>
    `;
  });
  document.getElementById("riwayat").classList.remove("hidden");
}

function closeRiwayat() {
  document.getElementById("riwayat").classList.add("hidden");
}

// detail riwayat
function detailRiwayat(index) {
  const data = JSON.parse(localStorage.getItem("riwayatTTM")) || [];
  currentTTM = data[index];
  barangList = currentTTM.barang;
  generateTTM();
}
