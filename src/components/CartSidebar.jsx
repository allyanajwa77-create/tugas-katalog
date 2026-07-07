function CartSidebar({ cart, onHapus }) {
  const formatRupiah = (angka) => {
    // Pastikan input adalah angka, jika tidak kembalikan 0
    const value = typeof angka === 'number' && !isNaN(angka) ? angka : 0;
    return value.toLocaleString("id-ID");
  };

  // Hitung total dengan memastikan data tersedia
  const totalHarga = cart.reduce((total, item) => {
    const price = item.price || 0;
    const quantity = item.quantity || 1;
    return total + (price * 15000 * quantity);
  }, 0);

  return (
    <div className="cart-sidebar">
      <h2>Keranjang ({cart.reduce((sum, item) => sum + (item.quantity || 1), 0)} item)</h2>
      <h3>Total: Rp {formatRupiah(totalHarga)}</h3>
      
      {cart.map((item, index) => (
        // Menggunakan kombinasi id dan index untuk menjamin key selalu unik
        <div key={`${item.id}-${index}`} className="cart-item">
          <div>
            <strong>{item.title}</strong>
            <p>
              {item.quantity || 1} x Rp {formatRupiah(Math.round((item.price || 0) * 15000))} = 
              <strong> Rp {formatRupiah(Math.round((item.price || 0) * 15000 * (item.quantity || 1)))}</strong>
            </p>
          </div>
          <button onClick={() => onHapus(index)}>Hapus</button>
        </div>
      ))}
    </div>
  );
}

export default CartSidebar;