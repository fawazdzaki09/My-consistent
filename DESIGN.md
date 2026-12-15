# DESIGN — My Consistent

**Build Habits. Track Progress. Stay Consistent.**

## 1. Masalah dan Pengguna

### Masalah yang ingin diselesaikan

Banyak orang memiliki keinginan untuk membangun kebiasaan positif, tetapi kesulitan mencatat rutinitas harian, menjaga konsistensi, dan memantau perkembangan mereka.

My Consistent hadir sebagai aplikasi pencatat rutinitas harian yang membantu pengguna mengelola kebiasaan, mencatat aktivitas yang telah diselesaikan, dan memantau pencapaian target mingguan.

### Pengguna utama

Pelajar, mahasiswa, dan individu yang ingin membangun rutinitas positif serta meningkatkan konsistensi dalam kehidupan sehari-hari.

### Aksi utama pengguna

1. Membuat rutinitas baru sesuai kebutuhan.
2. Mengelompokkan rutinitas berdasarkan kategori.
3. Menentukan target penyelesaian mingguan.
4. Mencatat rutinitas yang telah diselesaikan setiap hari.
5. Melihat riwayat penyelesaian rutinitas.
6. Memantau perkembangan melalui statistik dan grafik.

---

## 2. Fitur

### Fitur wajib

1. Dashboard yang menampilkan ringkasan rutinitas, minimal tiga kartu statistik, dan satu grafik.
2. Daftar rutinitas yang ditampilkan secara dinamis.
3. Pencarian rutinitas berdasarkan nama.
4. Filter rutinitas berdasarkan kategori atau status.
5. CRUD rutinitas: tambah, lihat, edit, dan hapus.
6. Halaman detail berdasarkan ID rutinitas.
7. Validasi formulir saat menambahkan atau mengedit rutinitas.
8. Integrasi API menggunakan `fetch()` dan `useEffect()`.
9. Penyimpanan data menggunakan `localStorage`.
10. Custom hook untuk membantu pengelolaan penyimpanan data.
11. Navigasi antarhalaman menggunakan React Router DOM.
12. Tampilan responsif untuk desktop dan perangkat seluler.

### Sistem utama: My Habit

My Habit merupakan sistem utama My Consistent untuk mencatat dan mengelola rutinitas harian pengguna.

Pengguna dapat:
- Menambahkan rutinitas baru.
- Melihat seluruh rutinitas yang dimiliki.
- Mengedit informasi rutinitas.
- Menghapus rutinitas.
- Mengelompokkan rutinitas berdasarkan kategori.
- Menandai rutinitas yang telah diselesaikan.
- Melihat riwayat penyelesaian rutinitas.

Pencatatan penyelesaian dilakukan berdasarkan tanggal. Setiap rutinitas hanya dapat dicatat satu kali pada tanggal yang sama.

### Fitur unik: Weekly Goals

Weekly Goals merupakan fitur pembeda My Consistent yang memungkinkan pengguna menentukan berapa kali suatu rutinitas ingin diselesaikan dalam satu minggu.

Pengguna tidak perlu menentukan hari tertentu. Mereka cukup menetapkan jumlah target yang ingin dicapai dalam seminggu.

Contoh:

| Rutinitas | Target mingguan |
|---|---:|
| Olahraga | 3 kali |
| Membaca buku | 5 kali |
| Belajar bahasa Inggris | 4 kali |
| Menghafal | 6 kali |

Sistem menghitung jumlah penyelesaian rutinitas dalam minggu berjalan dan membandingkannya dengan target yang ditentukan pengguna.

Contoh pencapaian:

- Target: 5 kali per minggu.
- Penyelesaian: 3 kali.
- Progress: 60%.

Rumus:

`Progress = (Jumlah penyelesaian minggu berjalan / Target mingguan) × 100%`

Ketentuan:
- Target mingguan ditentukan pengguna ketika membuat atau mengedit rutinitas.
- Target berupa angka 1–7 kali per minggu.
- Pengguna tidak diwajibkan memilih hari tertentu.
- Penyelesaian dihitung berdasarkan tanggal.
- Satu rutinitas tidak boleh dihitung lebih dari satu kali pada tanggal yang sama.
- Minggu dimulai pada hari Senin dan berakhir pada hari Minggu.
- Perhitungan target dimulai kembali pada minggu berikutnya.
- Riwayat penyelesaian dari minggu sebelumnya tetap disimpan.
- Jika pencapaian melebihi target, jumlah penyelesaian tetap ditampilkan. Progress bar secara visual dibatasi maksimal 100%.

### Fitur pendukung

- Search dan Filter.
- Habit Detail.
- Kategori rutinitas.
- Riwayat penyelesaian.
- Statistik perkembangan.
- Penyimpanan data menggunakan localStorage.
- Kutipan motivasi dari API.

### Tambahan jika semua fitur wajib sudah lolos pengujian

- Kalender aktivitas rutinitas.
- Pilihan tema terang dan gelap.
- Animasi sederhana pada indikator progres.
- Kutipan motivasi tambahan.

---

## 3. Halaman dan Alur Pengguna

### Daftar halaman

| Route | Isi halaman | Aksi utama |
|---|---|---|
| `/` | Dashboard berisi sambutan, statistik, grafik, dan ringkasan rutinitas | Melihat perkembangan rutinitas |
| `/explore` | Daftar rutinitas, pencarian, dan filter kategori/status | Mencari dan memilih rutinitas |
| `/explore/:id` | Detail rutinitas, target mingguan, riwayat, dan progres | Melihat informasi rutinitas |
| `/manage` | Daftar rutinitas dan formulir pengelolaan | Menambah, mengedit, dan menghapus rutinitas |
| `/about` | Informasi aplikasi, tujuan, dan pengembang | Mengenal aplikasi |
| `*` | Halaman ketika URL tidak ditemukan | Kembali ke Dashboard |

### Alur utama pengguna

1. Pengguna membuka Dashboard.
2. Pengguna masuk ke halaman Explore.
3. Pengguna mencari atau melihat daftar rutinitas.
4. Pengguna membuka detail rutinitas.
5. Pengguna masuk ke halaman Manage.
6. Pengguna menambahkan rutinitas baru melalui formulir.
7. Pengguna menentukan nama, kategori, dan target mingguan.
8. Rutinitas baru muncul pada daftar.
9. Pengguna menandai rutinitas sebagai selesai setiap kali berhasil melakukannya.
10. Sistem menyimpan tanggal penyelesaian.
11. Sistem memperbarui pencapaian target mingguan.
12. Dashboard menampilkan perkembangan terbaru.
13. Pengguna melakukan refresh dan data tetap tersimpan.

---

## 4. Sketsa Tampilan

### Desktop

- **Navigasi:** Sidebar di sebelah kiri berisi Dashboard, Explore, Manage, dan About.
- **Header:** Bagian atas halaman menampilkan judul halaman dan informasi pendukung.
- **Dashboard:** Tiga kartu statistik ditampilkan pada bagian atas, diikuti grafik perkembangan dan ringkasan rutinitas.
- **Explore:** Daftar rutinitas ditampilkan dalam bentuk kartu dengan kolom pencarian dan filter.
- **Detail:** Informasi rutinitas ditampilkan secara terstruktur, termasuk target mingguan, pencapaian, dan riwayat penyelesaian.
- **Manage:** Daftar rutinitas dan formulir tambah/edit disediakan dalam tampilan yang mudah digunakan.

### Mobile

- **Navigasi:** Menggunakan navigasi ringkas atau bottom navigation.
- **Header:** Ukuran lebih sederhana dan menyesuaikan layar.
- **Dashboard:** Kartu statistik disusun secara responsif, kemudian diikuti grafik.
- **Explore:** Kolom pencarian dan filter disusun secara vertikal.
- **Formulir:** Input dan tombol memenuhi lebar layar agar mudah digunakan.
- **Grafik:** Menyesuaikan ukuran layar tanpa menyebabkan scroll horizontal.

### Gaya desain

- **Konsep:** Bright & Playful.
- **Gaya visual:** Claymorphism.
- **Warna utama:** Sky Blue `#38A9E8`.
- **Warna sekunder:** Ocean Blue `#087DBB`.
- **Warna aksen:** Sunshine Yellow `#FFD447`.
- **Warna pendukung:** Warm Yellow `#FFF0B8`.
- **Warna latar:** Cloud White `#F5F8FC`.
- **Warna teks:** Deep Navy `#24364B`.
- **Warna netral:** White `#FFFFFF` dan Soft Gray `#E4EDF4`.
- **Komponen:** Kartu dan tombol dengan sudut membulat serta bayangan lembut.
- **Tipografi:** Bersih, sederhana, dan mudah dibaca.

Hindari warna hijau, sage, dan warna pastel yang terlalu pucat.

### Referensi desain

- Inspirasi tampilan: [Habit Tracker Mobile App — Behance](https://www.behance.net/gallery/202757087/Habit-Tracker-Mobile-App).
- Referensi komponen: [Material Design 3](https://m3.material.io/).

Pola yang akan diadaptasi:
- Tata letak kartu statistik.
- Hierarki tombol utama dan sekunder.
- Penggunaan warna untuk membedakan elemen penting.
- Tampilan kartu rutinitas yang sederhana.
- Navigasi yang mudah digunakan pada perangkat seluler.

### Kondisi UI

- **Daftar kosong:** Menampilkan pesan bahwa pengguna belum memiliki rutinitas dan tombol untuk menambahkannya.
- **Input tidak valid:** Menampilkan pesan kesalahan ketika kolom wajib belum diisi atau data tidak sesuai.
- **API loading:** Menampilkan indikator ketika data kutipan sedang dimuat.
- **API error:** Menampilkan pesan bahwa data tidak dapat dimuat dan menggunakan kutipan alternatif.
- **Data tidak ditemukan:** Menampilkan pesan ketika ID rutinitas tidak tersedia.
- **Konfirmasi hapus:** Meminta konfirmasi sebelum menghapus rutinitas.
- **Target belum tercapai:** Menampilkan jumlah penyelesaian dan sisa target mingguan.
- **Target tercapai:** Menampilkan indikator bahwa target mingguan telah tercapai.

---

## 5. Model Data

### Nama entitas utama

Habit (Rutinitas).

### Field dan tipe data

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | Number | Identitas unik rutinitas |
| `name` | String | Nama rutinitas |
| `category` | String | Kategori rutinitas |
| `target` | Number | Target penyelesaian dalam satu minggu |
| `targetType` | String | Jenis target: `daily` atau `weekly` |
| `completedDates` | Array of String | Daftar tanggal penyelesaian |
| `createdAt` | String | Tanggal pembuatan rutinitas |

### Contoh satu item

```js
{
  id: 1,
  name: "Membaca Al-Qur'an",
  category: "Spiritual",
  target: 5,
  targetType: "weekly",
  completedDates: [
    "2026-12-08",
    "2026-12-09",
    "2026-12-10"
  ],
  createdAt: "2026-12-08"
}
```

Keterangan:
- `id`: Identitas unik setiap rutinitas.
- `name`: Nama rutinitas yang dibuat pengguna.
- `category`: Kategori rutinitas.
- `target`: Jumlah penyelesaian yang ingin dicapai dalam satu minggu.
- `targetType`: Jenis target, apakah harian atau mingguan.
- `completedDates`: Daftar tanggal ketika rutinitas berhasil diselesaikan.
- `createdAt`: Tanggal ketika rutinitas dibuat.

Tidak diperlukan field jadwal hari karena pengguna cukup menentukan jumlah target mingguan tanpa memilih hari tertentu.

### Kategori rutinitas

1. Spiritual: Membaca Al-Qur'an, menghafal, dan beribadah.
2. Health: Olahraga, minum air, dan tidur tepat waktu.
3. Learning: Membaca buku, belajar, dan mempelajari bahasa.
4. Productivity: Membuat rencana dan mengatur jadwal.
5. Personal: Menulis jurnal dan pengembangan diri.

### Sumber data awal

Menggunakan minimal 5–10 data rutinitas fiktif sebagai data awal untuk menguji daftar, pencarian, filter, statistik, dan grafik.

### Key localStorage

`consistent-habits`

Data rutinitas disimpan di browser menggunakan `localStorage`. Setiap perubahan CRUD dan pencatatan penyelesaian harus tetap tersedia setelah halaman di-refresh.

### Perhitungan Weekly Goals

Jumlah penyelesaian mingguan dihitung dari tanggal yang berada dalam rentang Senin sampai Minggu pada minggu berjalan.

Contoh logika:

```js
const weeklyCompleted = completedDates.filter((date) => {
  // Periksa apakah tanggal berada
  // dalam minggu berjalan.
});
```

Perhitungan tersebut hanya contoh gambaran logika. Implementasi sebenarnya perlu menggunakan batas awal dan akhir minggu yang konsisten.

Progress dihitung dari jumlah penyelesaian mingguan dibagi target mingguan.

Riwayat tanggal sebelumnya tidak dihapus ketika minggu berganti. Sistem hanya menghitung ulang pencapaian berdasarkan rentang minggu yang sedang aktif.

### API baca-saja dan lokasi tampilannya

Menggunakan DummyJSON Quotes API:

```text
https://dummyjson.com/quotes?limit=5
```

API digunakan untuk mengambil kutipan motivasi yang ditampilkan pada Dashboard melalui komponen QuoteCard.

Pengambilan data menggunakan `fetch()` di dalam `useEffect()`. Aplikasi harus memiliki status loading, hasil berhasil, dan pesan error.

Data rutinitas tetap menggunakan `localStorage`, bukan berasal dari API.

---

## 6. Komponen dan Aliran Data

### Daftar komponen

| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| Navbar | Menampilkan navigasi utama | `activeRoute` |
| StatCard | Menampilkan statistik rutinitas | `title`, `value`, `icon` |
| HabitCard | Menampilkan informasi rutinitas | `habit`, `onComplete` |
| HabitForm | Formulir tambah dan edit rutinitas | `initialData`, `onSave` |
| SearchBar | Mencari rutinitas | `searchTerm`, `onSearch` |
| CategoryFilter | Memfilter kategori rutinitas | `category`, `onChange` |
| ProgressBar | Menampilkan persentase progres | `progress` |
| StreakBadge | Menampilkan jumlah streak jika digunakan | `streak` |
| MonthlyChart | Menampilkan grafik perkembangan | `chartData` |
| EmptyState | Menampilkan kondisi daftar kosong | `message` |
| QuoteCard | Menampilkan kutipan motivasi | `quote`, `author` |

### Pemilik state daftar

Komponen utama aplikasi atau layout bersama bertanggung jawab mengelola state daftar rutinitas agar data dapat digunakan oleh Dashboard, Explore, Detail, dan Manage.

Custom hook `useLocalStorage` digunakan untuk membaca dan menyimpan data rutinitas ke browser.

### Setelah form disimpan

1. Pengguna mengisi formulir rutinitas.
2. HabitForm memvalidasi input.
3. HabitForm memanggil callback `onSave`.
4. Komponen parent menerima data rutinitas.
5. Parent memperbarui state daftar menggunakan operasi array tanpa mutasi langsung.
6. Data baru disimpan melalui `useLocalStorage`.
7. Halaman yang menggunakan data tersebut menampilkan perubahan terbaru.

### Aliran data pencarian dan filter

1. Pengguna mengetik pada SearchBar.
2. SearchBar mengirimkan nilai pencarian melalui callback.
3. Parent menyimpan nilai pencarian menggunakan `useState`.
4. Daftar rutinitas disaring menggunakan `filter()`.
5. Hasil pencarian ditampilkan melalui HabitCard.

### Aliran data halaman detail

1. Pengguna memilih salah satu HabitCard.
2. React Router DOM membuka route `/explore/:id`.
3. Halaman HabitDetail mengambil ID dari URL.
4. Data dicari menggunakan `find()`.
5. Informasi rutinitas ditampilkan berdasarkan ID tersebut.

### Aliran data pencatatan harian

1. Pengguna menekan tombol selesai pada HabitCard.
2. Sistem mengambil tanggal hari ini.
3. Sistem memeriksa apakah tanggal tersebut sudah tercatat.
4. Jika belum, tanggal ditambahkan ke `completedDates`.
5. Jika sudah, sistem tidak menambahkan duplikasi.
6. State diperbarui dan data disimpan melalui `useLocalStorage`.
7. Statistik dan progres terkait diperbarui secara otomatis.

### Aliran data Weekly Goals

1. Pengguna menentukan target mingguan melalui HabitForm.
2. Nilai target disimpan pada field `target`.
3. Sistem mengambil daftar tanggal penyelesaian dari `completedDates`.
4. Sistem menghitung penyelesaian yang berada dalam minggu berjalan.
5. Jumlah tersebut dibandingkan dengan target mingguan.
6. Progress ditampilkan melalui ProgressBar.
7. Perhitungan diperbarui ketika pengguna mencatat rutinitas atau ketika minggu berganti.

### Hook yang dipakai

- `useState`: Mengelola state aplikasi dan input.
- `useEffect`: Mengambil data kutipan dari API.
- `useLocalStorage`: Custom hook untuk menyimpan dan membaca data rutinitas.

### Angka ringkasan dan grafik dihitung dari

- **Total Habits:** Jumlah seluruh rutinitas.
- **Completed Today:** Jumlah rutinitas yang selesai pada tanggal hari ini.
- **Weekly Goals Progress:** Ringkasan pencapaian target mingguan.
- **Current Streak:** Jumlah hari berturut-turut ketika pengguna menyelesaikan setidaknya satu rutinitas, jika metrik ini digunakan.
- **Grafik bulanan:** Jumlah penyelesaian rutinitas berdasarkan tanggal dalam bulan yang dipilih.

Seluruh statistik dan grafik dihitung dari data rutinitas lokal agar dapat berubah secara otomatis ketika pengguna melakukan CRUD atau menandai rutinitas sebagai selesai.

---

## 7. Kriteria Selesai

### Sistem utama My Habit

- [ ] Pengguna dapat menambahkan rutinitas baru dengan data yang valid.
- [ ] Pengguna dapat melihat seluruh rutinitas.
- [ ] Pengguna dapat membuka halaman detail berdasarkan ID.
- [ ] Pengguna dapat mengedit rutinitas.
- [ ] Pengguna dapat menghapus rutinitas dengan konfirmasi.
- [ ] Input kosong atau tidak valid ditolak dengan pesan yang jelas.
- [ ] Daftar rutinitas ditampilkan secara dinamis menggunakan `map()` dan memiliki key yang stabil.
- [ ] Search berfungsi berdasarkan nama rutinitas.
- [ ] Filter kategori atau status berfungsi.

### Daily Tracking dan Weekly Goals

- [ ] Pengguna dapat menandai rutinitas sebagai selesai.
- [ ] Sistem menyimpan tanggal penyelesaian rutinitas.
- [ ] Satu rutinitas tidak dapat dicatat dua kali pada tanggal yang sama.
- [ ] Pengguna dapat membatalkan pencatatan penyelesaian jika diperlukan.
- [ ] Pengguna dapat menentukan target 1–7 kali per minggu.
- [ ] Pengguna tidak diwajibkan memilih hari tertentu.
- [ ] Sistem menghitung pencapaian berdasarkan minggu berjalan.
- [ ] Sistem menggunakan rentang Senin sampai Minggu.
- [ ] Progress diperbarui setelah rutinitas dicatat atau dibatalkan.
- [ ] Perhitungan target dimulai kembali pada minggu berikutnya.
- [ ] Riwayat penyelesaian minggu sebelumnya tetap tersimpan.
- [ ] Pencapaian yang melebihi target tetap ditampilkan dengan benar.

### Dashboard dan API

- [ ] Statistik Dashboard menampilkan minimal tiga angka yang sesuai dengan data.
- [ ] Grafik Chart.js menampilkan perkembangan berdasarkan data rutinitas.
- [ ] Statistik dan grafik berubah setelah data yang relevan diperbarui.
- [ ] API dapat menampilkan loading, hasil, dan error.
- [ ] Fitur CRUD lokal tetap berfungsi ketika API gagal.

### Struktur dan kualitas aplikasi

- [ ] Data tetap tersimpan setelah halaman di-refresh.
- [ ] Minimal satu custom hook digunakan dalam aplikasi.
- [ ] Minimal lima komponen reusable di luar komponen halaman dibuat.
- [ ] Navigasi aktif berfungsi.
- [ ] ID yang tidak ditemukan menampilkan pesan yang jelas.
- [ ] URL yang tidak tersedia menampilkan halaman Not Found.
- [ ] Tampilan dapat digunakan di perangkat desktop dan ponsel.
- [ ] `npm run build` berhasil dijalankan.
- [ ] Aplikasi berhasil di-deploy dan dapat dibuka melalui URL produksi.