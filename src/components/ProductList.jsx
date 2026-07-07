import ProductCard from './ProductCard';

function ProductList({ products, onTambah, onSelect }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onTambah={() => onTambah(product)}
          onSelect={() => onSelect(product)} // Ini wajib ada
        />
      ))}
    </div>
  );
}

export default ProductList;