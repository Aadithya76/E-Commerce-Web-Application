import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function CartDrawer({ onClose }) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useContext(CartContext);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-black/40"
        onClick={onClose}
      />

      <motion.aside
        initial={{ x: 400 }}
        animate={{ x: 0 }}
        exit={{ x: 400 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 border-l border-[rgba(0,0,0,0.06)] overflow-y-auto"
      >
        <div className="p-8 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-apple font-semibold text-apple-dark">Bag</h3>
            <button onClick={onClose} className="text-2xl text-apple-gray">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto mb-6">
            {cart.length === 0 ? (
              <p className="text-center text-apple-gray py-12">Your bag is empty</p>
            ) : (
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item._id} className="flex gap-4 pb-4 border-b border-[rgba(0,0,0,0.06)] items-start">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover bg-white rounded-lg" />
                    <div className="flex-1">
                      <h4 className="font-medium text-apple-dark">{item.name}</h4>
                      <div className="text-apple-dark font-semibold">${item.price.toFixed(2)}</div>
                      <div className="flex items-center gap-3 mt-3">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="bg-[#f0f0f2] w-8 h-8 rounded-full flex items-center justify-center">−</button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="bg-[#f0f0f2] w-8 h-8 rounded-full flex items-center justify-center">+</button>
                        <button onClick={() => removeFromCart(item._id)} className="ml-auto text-sm text-red-600">Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="pt-4 border-t border-[rgba(0,0,0,0.06)]">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium text-apple-dark">Subtotal</span>
                <span className="text-2xl font-semibold text-apple-dark">${getTotalPrice()}</span>
              </div>
              <Link to="/checkout" onClick={onClose} className="block w-full text-center rounded-full bg-apple-blue text-white py-3 font-medium">Review Bag</Link>
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
}
