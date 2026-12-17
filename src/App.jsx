// src/App.jsx
import { useState, useEffect } from 'react';
import './App.css';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import Summary from './components/Summary';

const KEY = 'inventaris-event-items';

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(KEY);
    return saved
      ? JSON.parse(saved)
      : [{ id: 1, name: 'Speaker Aktif 15 inci', category: 'Audio', quantity: 2, status: 'Tersedia' }];
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const handleAddItem = (newItem) => setItems([...items, newItem]);
  const handleChangeStatus = (id, status) =>
    setItems(items.map((i) => (i.id === id ? { ...i, status } : i)));
  const handleDeleteItem = (id) => setItems(items.filter((i) => i.id !== id));

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Inventaris Perlengkapan Event</h1>
        <p>Pantau stok, peminjaman, dan kondisi alat acara</p>
      </header>
      <section className="kartu">
        <h2>Ringkasan</h2>
        <Summary items={items} />
      </section>
      <section className="kartu">
        <h2>Tambah Barang</h2>
        <ItemForm onAddItem={handleAddItem} />
      </section>
      <section className="kartu">
        <h2>Daftar Barang</h2>
        <ItemList
          items={items}
          onChangeStatus={handleChangeStatus}
          onDeleteItem={handleDeleteItem}
        />
      </section>
    </div>
  );
}

export default App;