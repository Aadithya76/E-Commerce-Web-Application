import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HeroSection({ title = 'The new classic.', subtitle = 'Shop premium products with a simplified, beautiful experience.' }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25,0.46,0.45,0.94] }}
      className="min-h-screen flex items-center justify-center text-center px-8 py-[120px] bg-white"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-[21px] text-apple-gray mb-4">New</p>
        <h1 className="font-apple font-bold text-[48px] md:text-[96px] leading-[0.95] text-apple-dark" style={{letterSpacing: '-0.04em'}}>
          {title}
        </h1>
        <p className="mt-6 text-[21px] text-apple-gray max-w-2xl mx-auto">{subtitle}</p>

        <div className="flex gap-4 justify-center mt-10">
          <Link to="/shop" className="rounded-full bg-apple-blue text-white px-6 py-2.5 text-[17px] hover:bg-[#0077ed] transition-colors duration-200">Shop the Collection</Link>
          <Link to="/shop" className="rounded-full border border-apple-blue text-apple-blue px-6 py-2.5 text-[17px] hover:bg-apple-blue hover:text-white transition-all duration-200">Learn More</Link>
        </div>

        <div className="mt-12 mx-auto w-full max-w-3xl">
          <div className="mx-auto aspect-[16/9] rounded-[32px] bg-gradient-to-b from-[#ffffff] to-[#e9e9ee] border border-[rgba(0,0,0,0.06)] shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden">
            <div className="w-[72%] h-[72%] rounded-[36px] bg-[#f5f5f7] border border-[rgba(0,0,0,0.06)] flex items-center justify-center">
              <div className="w-[52%] h-[82%] rounded-[28px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]" />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
