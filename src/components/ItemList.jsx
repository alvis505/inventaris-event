// src/components/ItemList.jsx
function ItemList({ items, onDeleteItem }) {
  if (items.length === 0) {
    return <p className="kosong">Belum ada barang.</p>;
  }
  return (
    <ul className="daftar-barang">
      {items.map((item) => (
        <li key={item.id} className="item-barang">
          <div className="nama-barang">
            <div>{item.name}</div>
            <div className="kategori">{item.category}</div>
          </div>
          <span className="jumlah">{item.quantity} unit</span>
          <span className={`badge badge-${item.status}`}>{item.status}</span>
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
  );
}

export default ItemList;