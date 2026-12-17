// src/components/ItemList.jsx
import { useState } from 'react';

const FILTERS = ['Semua', 'Tersedia', 'Dipinjam', 'Rusak'];
const STATUS = ['Tersedia', 'Dipinjam', 'Rusak'];

function ItemList({ items, onChangeStatus, onDeleteItem }) {
  const [filter, setFilter] = useState('Semua');
  const [keyword, setKeyword] = useState('');

  const filteredItems = items
    .filter((i) => filter === 'Semua' || i.status === filter)
    .filter((i) => i.name.toLowerCase().includes(keyword.trim().toLowerCase()));

  return (
    <div>
      <div className="baris">
        <input
          className="input"
          type="search"
          placeholder="Cari barang..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <div className="baris">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`tombol tombol-filter ${filter === f ? 'aktif' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {filteredItems.length === 0 ? (
        <p className="kosong">Tidak ada barang yang cocok.</p>
      ) : (
        <ul className="daftar-barang">
          {filteredItems.map((item) => (
            <li key={item.id} className="item-barang">
              <div className="nama-barang">
                <div>{item.name}</div>
                <div className="kategori">{item.category}</div>
              </div>
              <span className="jumlah">{item.quantity} unit</span>
              <span className={`badge badge-${item.status}`}>{item.status}</span>
              <select
                className="select"
                value={item.status}
                onChange={(e) => onChangeStatus(item.id, e.target.value)}
              >
                {STATUS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteItem(item.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ItemList;