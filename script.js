let barangList = [];
let riwayat = JSON.parse(localStorage.getItem("riwayatTTM")) || [];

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

  document.getElementById("namaBarang").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("keterangan").value = "";
}

// render tabel sementara
function renderTabelBarang() {
  const tbody = document.querySelector("#tabel-barang tbody");
  tbody.innerHTML = "";
  barangList.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${b.nama}</td>
        <td>${b.qty}</td>
        <td>${b.satuan}</td>
        <td>${b.ket}</td>
        <td><button class="btn-danger" onclick="hapusBarang(${i})">Hapus</button></td>
      </tr>`;
  });
}

function hapusBarang(index) {
  barangList.splice(index, 1);
  renderTabelBarang();
}

// generate TTM
function generateTTM() {
  if (barangList.length === 0) {
    alert("Tambahkan barang terlebih dahulu!");
    return;
  }

  const divisi = document.getElementById("divisi").value;
  const notes = document.getElementById("notes").value;
  const ttmNumber = "TTM-" + Date.now();
  const date = new Date().toLocaleString();

  // isi preview
  document.getElementById("ttm-number").innerText = ttmNumber;
  document.getElementById("print-date").innerText = date;
  document.getElementById("preview-divisi").innerText = divisi;
  document.getElementById("preview-notes").innerText = notes;

  // barcode
  JsBarcode("#barcode", ttmNumber, { format: "CODE128", width: 2, height: 40 });

  // isi tabel preview
  const tbody = document.querySelector("#preview-tabel tbody");
  tbody.innerHTML = "";
  barangList.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${b.nama}</td>
        <td>${b.qty}</td>
        <td>${b.satuan}</td>
        <td>${b.ket}</td>
      </tr>`;
  });

  // simpan ke riwayat
  riwayat.push({ ttmNumber, divisi, date, barangList });
  localStorage.setItem("riwayatTTM", JSON.stringify(riwayat));

  document.getElementById("preview").classList.remove("hidden");
}

// kirim TTM
function kirimTTM() {
  alert("TTM berhasil dikirim!");
  closePreview();
}

// tutup preview
function closePreview() {
  document.getElementById("preview").classList.add("hidden");
  barangList = [];
  renderTabelBarang();
}

// tampilkan riwayat
function lihatRiwayat() {
  const tbody = document.querySelector("#tabel-riwayat tbody");
  tbody.innerHTML = "";
  riwayat.forEach((r, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${r.ttmNumber}</td>
        <td>${r.divisi}</td>
        <td>${r.date}</td>
        <td><button class="btn-primary" onclick="lihatDetail(${i})">Lihat</button></td>
      </tr>`;
  });
  document.getElementById("riwayat").classList.remove("hidden");
}

function lihatDetail(i) {
  const r = riwayat[i];
  document.getElementById("ttm-number").innerText = r.ttmNumber;
  document.getElementById("print-date").innerText = r.date;
  document.getElementById("preview-divisi").innerText = r.divisi;
  document.getElementById("preview-notes").innerText = "";

  JsBarcode("#barcode", r.ttmNumber, { format: "CODE128", width: 2, height: 40 });

  const tbody = document.querySelector("#preview-tabel tbody");
  tbody.innerHTML = "";
  r.barangList.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${b.nama}</td>
        <td>${b.qty}</td>
        <td>${b.satuan}</td>
        <td>${b.ket}</td>
      </tr>`;
  });

  document.getElementById("preview").classList.remove("hidden");
  document.getElementById("riwayat").classList.add("hidden");
}

function closeRiwayat() {
  document.getElementById("riwayat").classList.add("hidden");
}
