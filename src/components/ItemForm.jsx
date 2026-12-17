// src/components/ItemForm.jsx
import { useState } from 'react';

const KATEGORI = ['Audio', 'Visual', 'Dekorasi', 'Konsumsi', 'Lainnya'];
const STATUS = ['Tersedia', 'Dipinjam', 'Rusak'];

function ItemForm({ onAddItem }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Audio');
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState('Tersedia');

  const terlaluPanjang = name.length > 50;
  const jumlahTidakValid = !Number.isInteger(quantity) || quantity < 1;
  const tidakValid = name.trim() === '' || terlaluPanjang || jumlahTidakValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onAddItem({
      id: Date.now(),
      name: name.trim(),
      category,
      quantity,
      status,
    });
    setName('');
    setQuantity(1);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Nama barang, mis. Speaker Aktif 15 inci"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input input-angka"
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
        />
      </div>
      <div className="baris">
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {KATEGORI.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="submit" className="tombol" disabled={tidakValid}>
          Tambah Barang
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat">Nama maksimal 50 karakter ({name.length}/50).</p>
      )}
      {jumlahTidakValid && (
        <p className="galat">Jumlah harus bilangan bulat minimal 1.</p>
      )}
    </form>
  );
}

export default ItemForm;