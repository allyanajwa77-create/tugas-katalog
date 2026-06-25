import ProductCard from "./ProductCard";

function ProductList({ products, onTambah }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          nama={product.nama}
          harga={product.harga}
          stok={product.stok}
          onTambah={() => onTambah(product)}
        />
      ))}
    </div>
  );
}

export default ProductList;