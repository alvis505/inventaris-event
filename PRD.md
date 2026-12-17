# PRD: Inventaris Perlengkapan Event

## 1. Ringkasan
Aplikasi web satu halaman untuk panitia event mencatat perlengkapan (audio, visual, dekorasi, konsumsi), jumlahnya, dan statusnya (tersedia, dipinjam, rusak). React + Vite (JavaScript `.jsx`), data di `localStorage`.

## 2. Iterasi (satu iterasi = satu feature branch = satu Pull Request)
### Iterasi 1 - Form dan Daftar Barang (`fitur/form-daftar-barang`)
- `ItemForm.jsx`: nama (wajib, maks 50 karakter), kategori, jumlah (bilangan bulat >= 1), status. Tombol nonaktif jika tidak valid. Memanggil `onAddItem(newItem)`.
- `ItemList.jsx`: props `items`, `onChangeStatus`, `onDeleteItem`. Menampilkan nama, kategori, jumlah, badge status, tombol Hapus.
### Iterasi 2 - Cari dan Filter (`fitur/cari-filter-barang`)
- Search bar pada nama barang (tidak peka huruf besar/kecil).
- Filter status: Semua, Tersedia, Dipinjam, Rusak. Keduanya berlaku bersamaan.
### Iterasi 3 - Ringkasan dan Ubah Status (`fitur/ringkasan-ubah-status`)
- `Summary.jsx`: prop `items`; menampilkan jumlah jenis barang, total unit, unit dipinjam, unit rusak.
- Dropdown ubah status pada tiap barang memanggil `onChangeStatus(id, status)`.

## 3. Kontrak Data
```json
{ "id": 1734230000000, "name": "Speaker Aktif 15 inci", "category": "Audio", "quantity": 2, "status": "Tersedia" }
```
- `category`: "Audio" | "Visual" | "Dekorasi" | "Konsumsi" | "Lainnya"
- `status`: "Tersedia" | "Dipinjam" | "Rusak"; `quantity`: number (integer >= 1)

## 4. Kriteria Penerimaan
- Update state immutable.
- Key localStorage: `inventaris-event-items`.
- `npm run build` lulus tanpa error maupun warning.