import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="p-6 text-gray-600">Loading product...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-md rounded-lg">
      <div className="flex flex-col md:flex-row gap-8">
        <img src={product.image} alt={product.title} className="h-64 object-contain mx-auto" />
        <div>
          <h2 className="text-3xl font-bold text-blue-600 mb-4">{product.title}</h2>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-lg text-gray-800 mb-2"><strong>Category:</strong> {product.category}</p>
          <p className="text-2xl font-bold text-green-600">${product.price}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
