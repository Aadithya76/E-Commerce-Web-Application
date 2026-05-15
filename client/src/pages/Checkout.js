import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { orderAPI } from '../api/endpoints';

export default function Checkout() {
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
  });

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-24 text-center">
        <p className="text-apple-gray">Your bag is empty</p>
      </div>
    );
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: cart.map((item) => ({ productId: item._id, name: item.name, price: item.price, quantity: item.quantity, image: item.image })),
        totalAmount: parseFloat(getTotalPrice()),
        shippingAddress: formData,
      };

      await orderAPI.create(orderData);
      clearCart();
      alert('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      alert('Failed to place order: ' + error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-24">
      <h1 className="text-4xl md:text-5xl font-apple font-semibold text-apple-dark mb-8">Review Bag</h1>

      <div className="grid lg:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-apple">
          <h2 className="text-2xl font-semibold text-apple-dark mb-6">Shipping</h2>

          <div className="space-y-4">
            <input name="name" value={formData.name} onChange={handleChange} required placeholder="Full name" className="w-full px-4 py-3 border border-[rgba(0,0,0,0.06)] rounded-lg focus:outline-none" />
            <input name="email" value={formData.email} onChange={handleChange} required placeholder="Email" className="w-full px-4 py-3 border border-[rgba(0,0,0,0.06)] rounded-lg focus:outline-none" />
            <input name="phone" value={formData.phone} onChange={handleChange} required placeholder="Phone" className="w-full px-4 py-3 border border-[rgba(0,0,0,0.06)] rounded-lg focus:outline-none" />
            <textarea name="address" value={formData.address} onChange={handleChange} rows="4" required placeholder="Address" className="w-full px-4 py-3 border border-[rgba(0,0,0,0.06)] rounded-lg focus:outline-none"></textarea>
          </div>

          <div className="mt-6 space-y-3">
            <button type="submit" disabled={loading} className="w-full rounded-full bg-apple-blue text-white py-3 font-medium">{loading ? 'Processing...' : 'Check Out'}</button>
            <button type="button" className="w-full rounded-full border border-[rgba(0,0,0,0.06)] py-3">Pay with Apple Pay</button>
          </div>
        </form>

        <aside className="bg-white p-8 rounded-apple">
          <h2 className="text-2xl font-semibold text-apple-dark mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div key={item._id} className="flex justify-between">
                <span className="text-apple-gray">{item.name} x {item.quantity}</span>
                <span className="font-medium text-apple-dark">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-2xl font-semibold text-apple-dark">
            <span>Total</span>
            <span>${getTotalPrice()}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
