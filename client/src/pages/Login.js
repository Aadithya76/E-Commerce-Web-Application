import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-[120px]">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-semibold text-apple-dark tracking-tight mb-3">Sign in for faster checkout.</h1>
        <p className="text-[17px] text-apple-gray">Sign in to your account</p>
      </div>

      <div className="bg-white p-10 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-[rgba(0,0,0,0.04)]">
        {error && <div className="bg-[#fff0f0] text-[#ff3333] px-4 py-3 rounded-xl mb-6 text-center text-sm font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray text-[17px]"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-5 py-3.5 bg-[#f5f5f7] border border-transparent rounded-xl focus:bg-white focus:border-apple-blue focus:ring-1 focus:ring-apple-blue outline-none transition-all duration-200 placeholder:text-apple-gray text-[17px]"
          />
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-apple-blue text-white py-3.5 rounded-full text-[17px] font-medium hover:bg-[#0077ed] transition-colors disabled:bg-apple-gray disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        </form>

        <p className="text-center text-apple-gray mt-6 text-[15px]">
          Don't have an account?{' '}
          <Link to="/register" className="text-apple-blue hover:underline font-medium">
            Register now.
          </Link>
        </p>

        <div className="mt-8 pt-6 border-t border-[rgba(0,0,0,0.06)] text-[13px] text-apple-gray text-center space-y-1">
          <p className="font-semibold text-apple-dark mb-2">Demo Credentials</p>
          <p>Admin: admin@shop.com / admin123</p>
          <p>User: user@shop.com / user123</p>
        </div>
      </div>
    </motion.div>
  );
}
