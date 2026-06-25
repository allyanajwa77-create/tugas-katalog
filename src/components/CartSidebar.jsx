function CartSidebar({ cart, onHapus }) {
  const formatRupiah = (angka) => {
    return angka.toLocaleString("id-ID");
  };

  const totalHarga = cart.reduce(
    (total, item) => total + item.harga,
    0
  );

  return (
    <div className="cart-sidebar">
      <div className="cart-header">
        <h2>Keranjang ({cart.length} item)</h2>

        <h3>
          Total: Rp {formatRupiah(totalHarga)}
        </h3>
      </div>

      <hr />

      {cart.length === 0 ? (
        <p className="empty-cart">
          Keranjang kosong
        </p>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            className="cart-item"
          >
            <div>
              <strong>{item.nama}</strong>

              <p>
                Rp{" "}
                {formatRupiah(
                  item.harga
                )}
              </p>
            </div>

            <button
              onClick={() =>
                onHapus(index)
              }
            >
              Hapus
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CartSidebar;