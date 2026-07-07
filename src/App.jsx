import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";
import CheckoutForm from "./components/CheckoutForm";
import ProductDetail from "./components/ProductDetail";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [query, setQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [kategori, setKategori] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [pesanCheckout, setPesanCheckout] = useState("");

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const tambahKeCart = (product) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex !== -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity = (newCart[existingIndex].quantity || 1) + 1;
        return newCart;
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const hapusItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const filteredProducts = products.length > 0 
    ? products.filter(p => (p?.title?.toLowerCase() || "").includes(debouncedSearch.toLowerCase()) && (kategori === "all" || p?.category === kategori))
        .sort((a, b) => {
          if (sortBy === "low-to-high") return a.price - b.price;
          if (sortBy === "high-to-low") return b.price - a.price;
          return 0;
        })
    : [];

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container">
      <h1>🛒 Mini Product Catalog</h1>
      <input className="search-box" type="text" placeholder="Cari..." onChange={(e) => setQuery(e.target.value)} />
      
      <div className="filter-buttons">
        <button onClick={() => setKategori("all")}>Semua</button>
        <button onClick={() => setKategori("men's clothing")}>Pria</button>
        <button onClick={() => setKategori("women's clothing")}>Wanita</button>
        <button onClick={() => setKategori("electronics")}>Elektronik</button>
        <button onClick={() => setKategori("jewelery")}>Perhiasan</button>
        
        <select onChange={(e) => setSortBy(e.target.value)} style={{ marginLeft: '10px' }}>
          <option value="default">Urutkan Harga</option>
          <option value="low-to-high">Termurah</option>
          <option value="high-to-low">Termahal</option>
        </select>
      </div>

      <div className="main-layout">
        <div className="catalog-section">
          <ProductList products={filteredProducts} onTambah={tambahKeCart} onSelect={setSelectedProduct} />
        </div>
        <div className="sidebar-section">
          <CartSidebar cart={cart} onHapus={hapusItem} />
          <CheckoutForm 
            nama={nama} setNama={setNama} email={email} setEmail={setEmail} 
            errors={errors} canCheckout={cart.length > 0} pesanCheckout={pesanCheckout} 
            onCheckout={(e) => { e.preventDefault(); setPesanCheckout("Pesanan berhasil!"); setCart([]); }} 
          />
        </div>
      </div>
      {selectedProduct && <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  );
}

export default App;