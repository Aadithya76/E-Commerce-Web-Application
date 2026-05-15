import React, { useContext, useState, useEffect, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { productAPI, orderAPI } from '../api/endpoints';

export default function AdminPanel() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Electronics',
    image: '',
    stock: '',
  });

  const fetchDataCallback = useCallback(async () => {
    setLoading(true);
    try {
      if (tab === 'products') {
        const response = await productAPI.getAll();
        setProducts(response.data);
      } else {
        const response = await orderAPI.getAll();
        setOrders(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchDataCallback();
  }, [user, navigate, fetchDataCallback]);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await productAPI.create({
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      });
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'Electronics',
        image: '',
        stock: '',
      });
      setShowForm(false);
      fetchDataCallback();
      alert('Product added successfully!');
    } catch (error) {
      alert('Failed to add product: ' + error.response?.data?.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        fetchDataCallback();
        alert('Product deleted successfully!');
      } catch (error) {
        alert('Failed to delete product');
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus);
      fetchDataCallback();
      alert('Order status updated!');
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-[#f5f5f7] text-apple-gray',
      processing: 'bg-blue-100 text-apple-blue',
      shipped: 'bg-purple-100 text-purple-600',
      delivered: 'bg-green-100 text-green-700',
    };
    return colors[status] || 'bg-[#f5f5f7] text-apple-gray';
  };

  return (
    <div className="min-h-screen bg-apple-light text-apple-dark font-apple flex">
      {/* Sidebar */}
      <div className="hidden md:block w-64 bg-white border-r border-[rgba(0,0,0,0.06)] min-h-screen pt-24">
        <div className="px-8">
          <h1 className="text-2xl font-semibold mb-8 tracking-tight">Admin Panel</h1>
          <nav className="space-y-2">
            <button
              onClick={() => {
                setTab('products');
                setShowForm(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 text-[15px] font-medium ${tab === 'products' ? 'bg-[#f5f5f7] text-apple-blue' : 'text-apple-dark hover:bg-[#f5f5f7]'}`}
            >
              📦 Products
            </button>
            <button
              onClick={() => {
                setTab('orders');
                setShowForm(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 text-[15px] font-medium ${tab === 'orders' ? 'bg-[#f5f5f7] text-apple-blue' : 'text-apple-dark hover:bg-[#f5f5f7]'}`}
            >
              📋 Orders
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden pt-24 px-8 md:px-16 pb-24">
        <div className="max-w-5xl mx-auto">
          {/* Tab Headers (Mobile) */}
          <div className="flex gap-4 mb-10 md:hidden bg-white p-2 rounded-2xl border border-[rgba(0,0,0,0.04)]">
            <button
              onClick={() => {
                setTab('products');
                setShowForm(false);
              }}
              className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                tab === 'products' ? 'bg-[#f5f5f7] text-apple-blue' : 'text-apple-gray'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => {
                setTab('orders');
                setShowForm(false);
              }}
              className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                tab === 'orders' ? 'bg-[#f5f5f7] text-apple-blue' : 'text-apple-gray'
              }`}
            >
              Orders
            </button>
          </div>

          {/* Products Tab */}
          {tab === 'products' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-4xl font-semibold tracking-tight">Products</h2>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className={`px-6 py-2.5 rounded-full text-[15px] font-medium transition-colors duration-200 ${showForm ? 'bg-[#f5f5f7] text-apple-dark hover:bg-[rgba(0,0,0,0.06)]' : 'bg-apple-blue text-white hover:bg-[#0077ed]'}`}
                >
                  {showForm ? 'Cancel' : '+ Add Product'}
                </button>
              </div>

              {/* Add Product Form */}
              {showForm && (
                <div className="bg-white p-10 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[rgba(0,0,0,0.02)] mb-12 animate-in fade-in duration-300">
                  <h3 className="text-2xl font-semibold mb-6 tracking-tight">Add New Product</h3>
                  <form onSubmit={handleAddProduct} className="space-y-5">
                    <input
                      type="text"
                      name="name"
                      placeholder="Product Name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray"
                    />
                    <textarea
                      name="description"
                      placeholder="Description"
                      value={formData.description}
                      onChange={handleFormChange}
                      required
                      rows="3"
                      className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray resize-none"
                    ></textarea>
                    <div className="grid md:grid-cols-2 gap-5">
                      <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleFormChange}
                        required
                        step="0.01"
                        className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray"
                      />
                      <div className="relative">
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleFormChange}
                          className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 appearance-none text-apple-dark"
                        >
                          <option value="Electronics">Electronics</option>
                          <option value="Clothing">Clothing</option>
                          <option value="Books">Books</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-apple-gray">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                        </div>
                      </div>
                    </div>
                    <input
                      type="text"
                      name="image"
                      placeholder="Image URL"
                      value={formData.image}
                      onChange={handleFormChange}
                      required
                      className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray"
                    />
                    <input
                      type="number"
                      name="stock"
                      placeholder="Stock Quantity"
                      value={formData.stock}
                      onChange={handleFormChange}
                      required
                      className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray"
                    />
                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full bg-apple-blue text-white py-3.5 rounded-full font-medium text-[17px] hover:bg-[#0077ed] transition-colors duration-200 shadow-sm"
                      >
                        Save Product
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products Table */}
              {loading && <div className="py-12 text-center text-apple-gray">Loading products...</div>}

              {!loading && products.length > 0 && (
                <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[rgba(0,0,0,0.02)] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(0,0,0,0.06)] bg-[#fbfbfd]">
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Image</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Name</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Price</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Stock</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(0,0,0,0.04)]">
                        {products.map((product) => (
                          <tr key={product._id} className="hover:bg-[#fbfbfd] transition-colors duration-150">
                            <td className="px-8 py-4">
                              <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#f5f5f7] flex items-center justify-center">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </td>
                            <td className="px-8 py-4 text-[15px] font-medium text-apple-dark">{product.name}</td>
                            <td className="px-8 py-4 text-[15px] text-apple-gray">${product.price.toFixed(2)}</td>
                            <td className="px-8 py-4 text-[15px] text-apple-gray">{product.stock}</td>
                            <td className="px-8 py-4 text-right">
                              <button
                                onClick={() => handleDeleteProduct(product._id)}
                                className="text-[13px] font-medium text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-full transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Orders Tab */}
          {tab === 'orders' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-4xl font-semibold tracking-tight mb-10">Orders</h2>

              {loading && <div className="py-12 text-center text-apple-gray">Loading orders...</div>}

              {!loading && orders.length > 0 && (
                <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[rgba(0,0,0,0.02)] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(0,0,0,0.06)] bg-[#fbfbfd]">
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Order ID</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Customer</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Total</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider">Status</th>
                          <th className="px-8 py-5 text-[13px] font-semibold text-apple-gray uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(0,0,0,0.04)]">
                        {orders.map((order) => (
                          <tr key={order._id} className="hover:bg-[#fbfbfd] transition-colors duration-150">
                            <td className="px-8 py-5 text-[14px] font-mono text-apple-gray">{order._id.slice(0, 8)}</td>
                            <td className="px-8 py-5 text-[15px] font-medium text-apple-dark">{order.userId?.name || 'Unknown'}</td>
                            <td className="px-8 py-5 text-[15px] font-medium text-apple-dark">${order.totalAmount.toFixed(2)}</td>
                            <td className="px-8 py-5">
                              <span className={`px-3 py-1.5 rounded-full text-[12px] font-medium ${getStatusColor(order.status)}`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <div className="relative inline-block text-left">
                                <select
                                  value={order.status}
                                  onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                                  className="appearance-none bg-[#f5f5f7] border border-transparent text-apple-dark text-[13px] font-medium rounded-full px-4 py-1.5 pr-8 focus:outline-none focus:ring-1 focus:ring-apple-blue transition-all cursor-pointer"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="processing">Processing</option>
                                  <option value="shipped">Shipped</option>
                                  <option value="delivered">Delivered</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-apple-gray">
                                  <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
