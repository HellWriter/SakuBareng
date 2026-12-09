<p align="center">
  <img src="./src/assets/sakubareng-logo.png" alt="Logo SakuBareng" width="96" />
</p>

<h1 align="center">SakuBareng</h1>

<p align="center">
  <strong>Dompet digital &amp; pengelolaan uang saku keluarga dengan desain Flat Neubrutalist.</strong><br />
  Transparan, terkontrol, dan interaktif untuk dua peran sekaligus: <b>Orang Tua</b> dan <b>Anak / Mahasiswa</b>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=000000" alt="React 18.3" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=FFFFFF" alt="TypeScript 5.6" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=FFFFFF" alt="Vite 5.4" />
  <img src="https://img.shields.io/badge/Interactive%20Screens-35%20Layar-BEFF6C?style=flat-square&labelColor=000000" alt="35 Layar Interaktif" />
</p>

---

## Tentang SakuBareng

**SakuBareng** adalah prototipe aplikasi FinTech keluarga berbasis web (*mobile viewport*) untuk membantu orang tua mengatur uang saku, memantau pengeluaran, dan melatih kemandirian finansial anak atau mahasiswa.

Antarmuka aplikasi dirancang dengan pendekatan **Flat Neubrutalist** yang terinspirasi dari gaya **Cashie** — mengutamakan kontras tinggi, garis tepi hitam solid yang tegas tanpa *drop shadow*, tipografi geometris dengan `tabular-nums`, serta blok warna semantik yang jelas di setiap aksi.

---

## Fitur Utama

### 1. Onboarding & Manajemen Keluarga (`C1–C8`)
- **Selamat Datang & Masuk:** Layar pembuka dengan identitas merek SakuBareng serta alur login.
- **Pemilihan Peran (`Akun Orang Tua` vs `Akun Anak / Mahasiswa`):** Alur penyiapan terpisah sesuai peran pengguna.
- **Setup Orang Tua:** Buat keluarga baru, buat & bagikan **Kode Keluarga** (`SARI-2026`), dan atur batas pengeluaran awal.
- **Setup Anak:** Gabung keluarga menggunakan kode undangan dan layar status **Menunggu Persetujuan**.

### 2. Mode Anak / Mahasiswa (`A1–A15`)
- **Beranda Saldo & Ringkasan 7 Hari:** Kartu saldo utama, aksi cepat (**Bayar QRIS**, **Transfer**, **Minta Uang**, **Statistik**), grafik pengeluaran 7 hari terakhir yang ringkas, dan daftar transaksi terbaru.
- **Bayar QRIS & QRIS Tampil:** Mendukung pemindaian QRIS statis merchant (`Scan QRIS`) maupun **QRIS Tampil** (*Customer-Presented QR* + *1D barcode kasir*) untuk pembayaran di gerai fisik seperti Indomaret, Alfamart, dan Koperasi Kampus.
- **Bayar Virtual Account (`A15`):** Alur 2 tahap (Input → Konfirmasi) untuk pembayaran e-commerce dan layanan digital (`Shopee`, `Traveloka`, `Tokopedia`, `Top-Up Game`, `Tagihan Kampus`) melalui `BCA VA`, `Mandiri VA`, `BRI VA`, dan `BNI VA`.
- **Transfer Keluarga & Rekening Bank (`A7`):** Kirim dana instan ke sesama anggota keluarga atau transfer umum ke rekening bank (`BCA`, `Mandiri`, `BRI`, `BNI`, `BSI`, `SeaBank`) melalui BI-FAST.
- **Tabungan Tujuan (`A9–A11`):** Kelola target tabungan, setor saldo ke target tertentu, atau tambah tujuan tabungan baru.
- **Minta Uang Tambahan (`A12–A13`):** Ajukan tambahan dana ke orang tua lengkap dengan nominal, alasan, kategori kebutuhan, dan lampiran bukti.
- **Statistik Pengeluaran (`A14`):** Halaman analitik khusus dengan **Pie Chart** interaktif, rincian per kategori, dan filter rentang waktu (**1 Hari**, **Mingguan**, **Bulanan**, **Tahunan**, serta **Custom Date Range**).
- **Riwayat & Unggah Struk (`A2–A3`):** Filter transaksi masuk/keluar/belum ada struk, detail struk digital, dan unggah foto struk transaksi.

### 3. Mode Orang Tua (`B1–B12`)
- **Ringkasan Keluarga (`B1`):** Pantau **Saldo Utama Orang Tua** (*Dompet Wali*), berpindah antar akun anak (**Raka** / **Nayla**) lewat *switcher* persegi panjang simetris, serta ringkasan pengeluaran 7 hari terakhir.
- **Top-Up Saldo Utama (`B10`):** Alur 3 tahap pengisian saldo (pilih metode → instruksi/kode bayar → verifikasi instan) via **Transfer Bank / VA**, **Agen / Minimarket** (`Alfamart / Alfamidi`, `Indomaret`), dan **E-Wallet** (`GoPay`, `OVO`, `DANA`).
- **Metode Pembayaran (`B11`):** Kelola rekening bank, e-wallet, dan kartu debit/kredit sebagai sumber dana orang tua (atur utama, aktif/nonaktifkan, tambah sumber dana baru, atau hapus).
- **Kirim Uang Saku (`B2`):** Kirim uang saku langsung ke anak yang dipilih beserta opsi jadwal rutin otomatis.
- **Persetujuan Permintaan Dana (`B6–B8`):** Setujui permintaan anak dengan otorisasi keamanan atau tolak permintaan disertai alasan/catatan.
- **Pengaturan Limit (`B9`) & Aktivitas Anak (`B3–B4`):** Atur limit harian, bulanan, per transaksi, uang saku rutin, serta kewajiban unggah struk.
- **Statistik Pengeluaran Anak (`B12`):** Pantau proporsi kategori pengeluaran anak dengan **Pie Chart** dan filter rentang tanggal fleksibel.

### 4. Keamanan Biometrik & Fallback PIN
- **Toggle Persisten per Profil:** Pengaturan **Verifikasi Biometrik (Sidik Jari / Face ID)** tersedia di **Profil Orang Tua (`B5`)** dan **Profil Anak (`A4`)**, disimpan secara independen per akun (`ortu`, `raka`, `nayla`) di `localStorage` (`sakubareng_biometric_prefs_v1`).
- **Prompt Biometrik + Fallback Aman:** Saat aktif, transaksi sensitif (persetujuan permintaan, kirim uang saku, bayar QRIS, QRIS Tampil, Virtual Account, dan transfer) menampilkan dialog pemindaian biometrik dengan tombol fallback **"Gunakan PIN"** dan **"Batal"**.
- **Mode PIN Langsung:** Jika biometrik dimatikan di profil akun terkait, alur langsung diarahkan ke verifikasi **PIN 6 digit**.

### 5. Identitas Visual Lembaga & Perusahaan (`BrandLogo`)
- Seluruh daftar bank, penyedia Virtual Account, agen/minimarket, e-wallet, dan merchant transaksi menggunakan komponen [`BrandLogo`](src/components/neo/BrandLogo.tsx) berbasis vektor SVG dalam *container* putih netral ber-border hitam dengan *aspect ratio* terjaga serta *fallback* inisial 2 huruf yang rapi.

---

## Daftar 35 Layar Prototipe

| Kelompok | ID Layar | Cakupan Alur |
| :--- | :--- | :--- |
| **Onboarding & Keluarga (`C`)** | `C1` – `C8` | Selamat Datang, Masuk, Pilih Peran, Buat Keluarga, Kode Keluarga, Aturan Awal, Gabung Keluarga, Menunggu Persetujuan |
| **Mode Anak / Mahasiswa (`A`)** | `A1` – `A15` | Beranda, Riwayat, Unggah Struk, Profil, Bayar QRIS & QRIS Tampil, QRIS Sukses, Transfer, Transfer Sukses, Tabungan, Setor Tabungan, Tujuan Baru, Minta Uang, Terkirim, Statistik, Bayar Virtual Account |
| **Mode Orang Tua (`B`)** | `B1` – `B12` | Ringkasan Keluarga, Kirim Uang Saku, Aktivitas Anak, Detail Struk, Profil, Permintaan Uang, Disetujui, Tolak, Atur Limit, Top-Up Saldo, Metode Bayar, Statistik |

---

## Design System (Flat Neubrutalist)

| Token CSS | Nilai Hex | Penggunaan Semantik |
| :--- | :--- | :--- |
| `--neo-canvas` | `#FFFDF5` | Latar kanvas utama aplikasi |
| `--neo-surface` | `#FFFFFF` | Permukaan kartu & *input* |
| `--neo-ink` | `#000000` | Teks utama, ikon & border solid (`2px`–`2.5px`) |
| `--neo-lime` | `#BEFF6C` | Saldo anak, status disetujui, struk terlampir |
| `--neo-mint` | `#49DBC8` | Aksen info, QRIS & mode anak |
| `--neo-yellow` | `#FFF172` | Status menunggu, peringatan & belum ada struk |
| `--neo-violet` | `#AF96FB` | Saldo utama & aksen mode orang tua |
| `--neo-magenta` | `#FD9FDD` | Aksen transfer & elemen sekunder |
| `--neo-orange` | `#FC7339` | Aksi berbahaya, error, ditolak & badge notifikasi |

**Standar UI:**
- **Zero Drop Shadow:** `--shadow-card`, `--shadow-btn`, `--shadow-sm`, dan `--shadow-phone` bernilai `none` (tampilan flat tegas).
- **Touch Target:** Kontrol interaktif utama dan tombol keypad menggunakan ukuran minimal sentuh `44×44px` (`48px` untuk tombol utama & keypad PIN).
- **Tipografi:** `Work Sans` dengan angka tabular (`tabular-nums`) dan penyesuaian ukuran dinamis untuk nominal Rupiah besar.

---

## Tech Stack

- **React** `^18.3.1` + **React DOM** `^18.3.1`
- **TypeScript** `^5.6.3`
- **Vite** `^5.4.11`
- **Lucide React** `^0.469.0`

---

## Struktur Proyek

```text
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                     # Shell prototipe, panel QA sidebar & modal verifikasi Biometrik/PIN
    ├── main.tsx                    # Entry point React
    ├── vite-env.d.ts
    ├── assets/
    │   └── sakubareng-logo.png     # Logo transparan SakuBareng
    ├── components/neo/             # Primitif UI Flat Neubrutalist
    │   ├── BrandLogo.tsx           # Logo vektor bank, VA, minimarket, e-wallet & fallback inisial
    │   ├── NeoBadge.tsx
    │   ├── NeoBottomNav.tsx
    │   ├── NeoButton.tsx
    │   ├── NeoCard.tsx
    │   ├── NeoCharts.tsx           # Grafik batang 7 hari & Pie Chart kategori
    │   ├── NeoChildSwitcher.tsx    # Switcher simetris akun anak (Mode Ortu)
    │   ├── NeoHeader.tsx
    │   ├── NeoInput.tsx            # Input teks, input Rupiah, textarea & quick chips
    │   ├── NeoStarburst.tsx
    │   ├── NeoToggle.tsx
    │   └── index.ts
    ├── screens/
    │   ├── auth/AuthScreens.tsx    # Layar C1–C8
    │   ├── anak/AnakScreens.tsx    # Layar A1–A15
    │   └── ortu/OrtuScreens.tsx    # Layar B1–B12
    ├── state/
    │   ├── AppContext.tsx          # State global keluarga, transaksi, biometrik & validasi limit
    │   └── mockData.ts             # Data awal Raka, Nayla, Ibu Sari, transaksi & format Rupiah
    ├── styles/
    │   └── tokens.css              # Design tokens, grid & utility styles
    └── types/
        └── sakubareng.ts           # Definisi tipe TypeScript domain SakuBareng
```

---

## Cara Menjalankan Secara Lokal

### Prasyarat
- **Node.js** versi 18 ke atas
- **npm**

### Langkah Instalasi

```bash
# 1. Clone repository
git clone https://github.com/HellWriter/SakuBareng.git
cd SakuBareng

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

### Build & Preview Produksi

```bash
# Compile TypeScript & build bundle produksi
npm run build

# Pratinjau hasil build secara lokal
npm run preview
```

---

## Kredensial & Panduan Uji Coba

Untuk memudahkan eksplorasi seluruh skenario antar-peran, tersedia **Panel QA & Navigasi Layar** di sebelah kiri *viewport* ponsel:

| Data Uji | Nilai | Keterangan |
| :--- | :--- | :--- |
| **Kode Keluarga** | `SARI-2026` | Digunakan saat anak bergabung ke keluarga (`C7`) |
| **PIN Keamanan** | `123456` | PIN verifikasi persetujuan Orang Tua & transaksi Anak |
| **Akun Anak** | `Raka` / `Nayla` | Bisa diganti langsung melalui Panel QA atau Switcher di Beranda Ortu |

- **Uji Alur Lintas Peran:** Ajukan **Minta Uang (`A12`)** sebagai *Raka* atau *Nayla*, lalu berpindah ke **Mode Ortu** melalui Panel QA dan setujui permintaan tersebut di **Permintaan (`B6`)**.
- **Uji Biometrik vs PIN:** Matikan/nyalakan toggle **Verifikasi Biometrik** di profil **Orang Tua (`B5`)** maupun **Anak (`A4`)**, lalu coba lakukan pembayaran QRIS, Virtual Account, atau persetujuan dana.
- **Reset Kondisi Awal:** Klik tombol **Reset Data Awal** di bagian bawah Panel QA untuk mengembalikan seluruh saldo, riwayat transaksi, dan preferensi biometrik ke kondisi semula.
