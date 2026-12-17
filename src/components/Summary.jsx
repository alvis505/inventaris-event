// src/components/Summary.jsx
function Summary({ items }) {
  const totalUnit = items.reduce((sum, i) => sum + i.quantity, 0);
  const unitRusak = items
    .filter((i) => i.status === 'Rusak')
    .reduce((sum, i) => sum + i.quantity, 0);
  const unitDipinjam = items
    .filter((i) => i.status === 'Dipinjam')
    .reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="ringkasan">
      <div className="statistik"><strong>{items.length}</strong><span>Jenis barang</span></div>
      <div className="statistik"><strong>{totalUnit}</strong><span>Total unit</span></div>
      <div className="statistik"><strong>{unitDipinjam}</strong><span>Unit dipinjam</span></div>
      <div className="statistik"><strong>{unitRusak}</strong><span>Unit rusak</span></div>
    </div>
  );
}

export default Summary;