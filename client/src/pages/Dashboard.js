import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { orderAPI } from '../api/endpoints';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await orderAPI.getMyOrders();
        setOrders(response.data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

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
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl mx-auto px-8 py-[120px]">
      <p className="text-[14px] text-apple-gray mb-3">Account</p>
      <h1 className="text-[48px] md:text-[56px] font-semibold tracking-[-0.02em] text-apple-dark mb-2">Order History</h1>
      <p className="text-[17px] text-apple-gray mb-12">Welcome, {user?.name}!</p>

      {loading && <p className="text-apple-gray">Loading orders...</p>}

      {!loading && orders.length === 0 && (
        <p className="text-apple-gray">You haven't placed any orders yet.</p>
      )}

      {!loading && orders.length > 0 && (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-[#f5f5f7] p-8 rounded-[24px]">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-6 border-b border-[rgba(0,0,0,0.06)] gap-4">
                <div>
                  <p className="text-[13px] text-apple-gray font-semibold uppercase tracking-wider mb-1">Order ID</p>
                  <p className="font-mono text-apple-dark">{order._id.slice(0, 10)}...</p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[13px] font-medium ${getStatusColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <div>
                  <p className="text-[13px] text-apple-gray font-semibold uppercase tracking-wider mb-2">Items</p>
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="text-apple-dark text-[15px] font-medium">
                        {item.name} <span className="text-apple-gray font-normal">x {item.quantity}</span>
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[13px] text-apple-gray font-semibold uppercase tracking-wider mb-2">Shipping Address</p>
                  <p className="text-apple-dark text-[15px] font-medium">{order.shippingAddress.name}</p>
                  <p className="text-apple-gray text-[15px] mt-1">{order.shippingAddress.address}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-[rgba(0,0,0,0.06)]">
                <div>
                  <p className="text-[13px] text-apple-gray font-semibold uppercase tracking-wider mb-1">Total Amount</p>
                  <p className="text-2xl font-semibold text-apple-dark">${order.totalAmount.toFixed(2)}</p>
                </div>
                <p className="text-sm text-apple-gray">
                  {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
