import { useState, useEffect } from "react";
import { productsAPI } from "@/lib/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", image: "", category: "" });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productsAPI.getAll();
        setProducts(response.data.products || []);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.image || !form.category) return;
    // Note: This would need a proper API endpoint to add products
    alert('Add product functionality would need to be implemented with a proper API endpoint');
    setForm({ name: "", price: "", image: "", category: "" });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      // Note: This would need a proper API endpoint to delete products
      alert('Delete product functionality would need to be implemented with a proper API endpoint');
    }
  };

  if (loading) {
    return (
      <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading products...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-red-600">Error loading products: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
      <div className="bg-white rounded-xl shadow p-8 mb-8">
        <h1 className="text-2xl font-bold mb-4 text-purple-700">Products ({products.length})</h1>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 items-end mb-6">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Price</label>
            <input
              name="price"
              type="number"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              className="border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Image URL</label>
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              className="border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Category</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border rounded px-3 py-2"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-purple-600 text-white px-6 py-2 rounded font-semibold hover:bg-purple-700 transition"
          >
            Add Product
          </button>
        </form>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b bg-purple-50">
                <th className="py-2">Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Sale Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b hover:bg-purple-100">
                  <td className="py-2">
                    <img 
                      src={product.imageUrl || product.image} 
                      alt={product.name} 
                      className="w-12 h-12 rounded object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/60';
                      }}
                    />
                  </td>
                  <td className="font-semibold">{product.name}</td>
                  <td>${product.price?.toFixed(2)}</td>
                  <td>
                    {product.salePrice ? `$${product.salePrice.toFixed(2)}` : '-'}
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded text-xs ${
                      product.stockQuantity <= 0 ? 'bg-red-100 text-red-700' :
                      product.stockQuantity <= 10 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {product.stockQuantity || 0}
                    </span>
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded text-xs ${
                      product.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <button className="text-green-600 hover:underline mr-2">Edit</button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-6 text-gray-400">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Products;
