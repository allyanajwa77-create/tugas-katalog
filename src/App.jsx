import { useState, useEffect } from "react";
import { products } from "./data/products";

import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";
import CheckoutForm from "./components/CheckoutForm";

import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");
  const [kategori, setKategori] = useState("Semua");

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});
  const [pesanCheckout, setPesanCheckout] = useState("");

  // App Loaded
  useEffect(() => {
    console.log("App loaded");
  }, []);

  // Update title
  useEffect(() => {
    document.title = `Keranjang (${cart.length})`;
  }, [cart]);

  // Tambah produk ke cart
  const tambahKeCart = (product) => {
    setCart([...cart, product]);
  };

  // Hapus item dari cart
  const hapusItem = (index) => {
    const cartBaru = [...cart];
    cartBaru.splice(index, 1);
    setCart(cartBaru);
  };

  // Validasi form
  const validate = () => {
    const newErrors = {};

    if (!nama.trim()) {
      newErrors.nama = "Nama wajib diisi";
    } else if (nama.trim().length < 3) {
      newErrors.nama = "Nama minimal 3 karakter";
    }

    if (!email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!email.includes("@")) {
      newErrors.email = "Email harus mengandung @";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const formValid =
    nama.trim().length >= 3 &&
    email.includes("@");

  const canCheckout =
    formValid &&
    cart.length > 0;

  // Checkout
  const handleCheckout = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (cart.length === 0) {
      setPesanCheckout(
        "Keranjang masih kosong"
      );
      return;
    }

    setPesanCheckout(
      `Terima kasih ${nama}, pesanan berhasil dibuat!`
    );

    setCart([]);
    setNama("");
    setEmail("");
    setErrors({});
  };

  // Search + Filter
  const filteredProducts = products.filter(
    (product) => {
      const cocokNama =
        product.nama
          .toLowerCase()
          .includes(
            query.toLowerCase()
          );

      const cocokKategori =
        kategori === "Semua" ||
        product.kategori === kategori;

      return (
        cocokNama &&
        cocokKategori
      );
    }
  );

  return (
    <div className="container">
      <h1>🛒 Mini Product Catalog</h1>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Cari produk..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
        />
      </div>

      <div className="filter-buttons">
        <button
          onClick={() =>
            setKategori("Semua")
          }
        >
          Semua
        </button>

        <button
          onClick={() =>
            setKategori("Makanan")
          }
        >
          Makanan
        </button>

        <button
          onClick={() =>
            setKategori("Minuman")
          }
        >
          Minuman
        </button>
      </div>

      {/* Layout Utama */}
      <div className="main-layout">

        {/* Produk */}
        <div className="catalog-section">
          <ProductList
            products={filteredProducts}
            onTambah={tambahKeCart}
          />
        </div>

        {/* Sidebar */}
        <div className="sidebar-section">
          <CartSidebar
            cart={cart}
            onHapus={hapusItem}
          />

          <CheckoutForm
            nama={nama}
            setNama={setNama}
            email={email}
            setEmail={setEmail}
            errors={errors}
            onCheckout={handleCheckout}
            canCheckout={canCheckout}
            pesanCheckout={pesanCheckout}
          />
        </div>

      </div>
    </div>
  );
}

export default App;