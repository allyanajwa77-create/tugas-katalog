function ProductDetail({ product, onClose }) {
  if (!product) return null; // Keamanan tambahan

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={product.image} alt={product.title} style={{ width: '150px' }} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p><strong>Kategori:</strong> {product.category}</p>
        <p><strong>Harga:</strong> Rp {Math.round(product.price * 15000).toLocaleString('id-ID')}</p>
        <button onClick={onClose} style={{ marginTop: '20px' }}>Tutup</button>
      </div>
    </div>
  );
}
export default ProductDetail;