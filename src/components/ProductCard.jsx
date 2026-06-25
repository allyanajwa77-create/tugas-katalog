function ProductCard({ nama, harga, stok, onTambah }) {
  const formatRupiah = (angka) => {
    return angka.toLocaleString("id-ID");
  };

  return (
    <div className="product-card">
      <h3>{nama}</h3>

      <p className="price">
        Rp {formatRupiah(harga)}
      </p>

      <span
        className={
          stok ? "badge tersedia" : "badge habis"
        }
      >
        {stok ? "Tersedia" : "Habis"}
      </span>

      <button
        onClick={onTambah}
        disabled={!stok}
      >
        + Tambah
      </button>
    </div>
  );
}

export default ProductCard;