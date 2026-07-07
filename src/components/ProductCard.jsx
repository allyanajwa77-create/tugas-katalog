function ProductCard({ product, onTambah, onSelect }) { // Tambahkan onSelect di sini
  const hargaRupiah = Math.round(product.price * 15000);

  const formatRupiah = (angka) => {
    return angka.toLocaleString("id-ID");
  };

  return (
    // Tambahkan onClick={onSelect} agar saat kartu diklik, modal terbuka
    <div className="product-card" onClick={onSelect} style={{ cursor: "pointer" }}>
      <img 
        src={product.image} 
        alt={product.title} 
        style={{ width: "100%", height: "150px", objectFit: "contain" }} 
      />
      
      <h3>{product.title}</h3>

      <p className="price">
        Rp {formatRupiah(hargaRupiah)}
      </p>

      <span className="badge tersedia">
        Tersedia
      </span>

      <button 
        onClick={(e) => {
          e.stopPropagation(); // Mencegah modal terbuka saat tombol diklik
          onTambah(product);
        }}
      >
        + Tambah
      </button>
    </div>
  );
}

export default ProductCard;