function CheckoutForm({
  nama,
  setNama,
  email,
  setEmail,
  errors,
  onCheckout,
  canCheckout,
  pesanCheckout,
}) {
  return (
    <div className="checkout-form">
      <h2>Form Checkout</h2>

      <form onSubmit={onCheckout}>
        <div className="form-group">
          <label>Nama</label>

          <input
            type="text"
            value={nama}
            onChange={(e) =>
              setNama(e.target.value)
            }
            placeholder="Masukkan nama"
          />

          {errors.nama && (
            <p className="error">
              {errors.nama}
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Masukkan email"
          />

          {errors.email && (
            <p className="error">
              {errors.email}
            </p>
          )}
        </div>

        {nama && email && (
          <div className="preview">
            <p>
              Halo, <strong>{nama}</strong>!
              Pesanan akan dikirim ke{" "}
              <strong>{email}</strong>
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={!canCheckout}
        >
          Checkout
        </button>
      </form>

      {pesanCheckout && (
        <p className="success-message">
          {pesanCheckout}
        </p>
      )}
    </div>
  );
}

export default CheckoutForm;