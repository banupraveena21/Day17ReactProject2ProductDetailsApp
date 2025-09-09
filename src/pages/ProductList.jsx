import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Product List</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <Link to={`/product/${product.id}`} key={product.id} className="border rounded-lg p-4 hover:shadow-lg bg-white">
            <img src={product.image} alt={product.title} className="h-40 object-contain mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800">{product.title}</h3>
            <p className="text-blue-600 font-bold mt-2">${product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
