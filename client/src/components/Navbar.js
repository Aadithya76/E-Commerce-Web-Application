import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const [showCart, setShowCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="sticky top-0 z-50 h-12 backdrop-filter backdrop-saturate-150 backdrop-blur-[20px] bg-white/80 border-b border-[rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-12">
          <div className="h-12 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3 font-apple font-semibold text-2xl text-apple-dark">
              <span className="text-xl"></span>
              <span className="hidden sm:inline">Store</span>
            </Link>

            <div className="hidden md:flex items-center flex-1 justify-center max-w-2xl px-6">
              <input
                aria-label="Search"
                placeholder="Search apple.com"
                className="w-full bg-white/60 border border-[rgba(0,0,0,0.08)] rounded-full px-4 py-2 text-sm text-apple-dark placeholder:text-apple-gray focus:outline-none focus:ring-1 focus:ring-apple-blue"
              />
            </div>

            <div className="flex items-center gap-4">
              {!user ? (
                <>
                  <Link to="/login" className="text-sm text-apple-dark hover:text-apple-blue">
                    Login
                  </Link>
                  <Link to="/register" className="text-sm rounded-full border border-apple-blue text-apple-blue px-4 py-1.5 hover:bg-apple-blue hover:text-white transition-colors duration-200">
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline text-sm text-apple-dark">Hi, {user.name}</span>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-sm text-apple-dark hover:text-apple-blue font-medium">
                      Admin
                    </Link>
                  )}
                  <Link to="/orders" className="text-sm text-apple-dark hover:text-apple-blue">
                    Order History
                  </Link>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowCart(true)}
                    className="relative text-apple-dark hover:text-apple-blue text-lg"
                    aria-label="Open Bag"
                  >
                    <span className="text-lg">👜</span>
                    {cart.length > 0 && (
                      <sup className="ml-1 -mt-1 inline-block text-[11px] font-semibold text-white bg-apple-blue rounded-full w-5 h-5 leading-5 text-center">
                        {cart.length}
                      </sup>
                    )}
                  </motion.button>

                  <button onClick={handleLogout} className="text-sm text-apple-dark hover:text-apple-blue">
                    Logout
                  </button>
                </>
              )}

              <button className="md:hidden text-apple-dark" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Open menu">☰</button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-2 pb-4 border-t border-[rgba(0,0,0,0.06)] space-y-3">
              {!user ? (
                <>
                  <Link to="/login" className="block text-apple-dark">Login</Link>
                  <Link to="/register" className="block text-apple-blue">Register</Link>
                </>
              ) : (
                <>
                  <span className="block text-apple-dark">Hi, {user.name}</span>
                  {user.role === 'admin' && <Link to="/admin" className="block text-apple-blue">Admin Panel</Link>}
                  <Link to="/orders" className="block text-apple-dark">Order History</Link>
                  <button onClick={() => setShowCart(true)} className="block text-apple-dark text-left">Bag ({cart.length})</button>
                  <button onClick={handleLogout} className="block text-apple-dark">Logout</button>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {showCart && <CartDrawer onClose={() => setShowCart(false)} />}
    </>
  );
}
