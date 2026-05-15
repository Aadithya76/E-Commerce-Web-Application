import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';

export default function Home() {

  return (
    <div>
      <HeroSection
        title="Store, reimagined."
        subtitle="A refined shopping experience with spacious layouts, quiet luxury, and effortless checkout."
      />

      <section className="py-[120px] bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-apple p-8 text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold text-apple-dark mb-2">Fast shipping</h3>
              <p className="text-apple-gray text-[17px] leading-7">Orders move quickly and reliably, with clear updates along the way.</p>
            </div>
            <div className="bg-white rounded-apple p-8 text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-apple-dark mb-2">Secure checkout</h3>
              <p className="text-apple-gray text-[17px] leading-7">Protected payments and a clean checkout flow help keep things simple.</p>
            </div>
            <div className="bg-white rounded-apple p-8 text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-apple-dark mb-2">Best value</h3>
              <p className="text-apple-gray text-[17px] leading-7">Premium presentation, competitive pricing, and less visual noise.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[120px] bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-end justify-between gap-8 mb-10">
            <div>
              <p className="text-[14px] text-apple-gray mb-3">Categories</p>
              <h2 className="text-[48px] md:text-[56px] leading-tight font-semibold text-apple-dark tracking-[-0.02em]">Shop by category</h2>
            </div>
            <Link to="/shop" className="hidden md:inline-flex rounded-full border border-apple-blue text-apple-blue px-6 py-2.5 text-[17px] hover:bg-apple-blue hover:text-white transition-all duration-200">Browse Store</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/shop?category=Electronics" className="bg-[#f5f5f7] rounded-apple p-8 min-h-[220px] flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300">
              <div className="text-4xl">📱</div>
              <div>
                <h3 className="text-2xl font-semibold text-apple-dark">Electronics</h3>
                <p className="mt-2 text-apple-gray">Phones, audio, and more.</p>
              </div>
            </Link>
            <Link to="/shop?category=Clothing" className="bg-[#f5f5f7] rounded-apple p-8 min-h-[220px] flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300">
              <div className="text-4xl">👕</div>
              <div>
                <h3 className="text-2xl font-semibold text-apple-dark">Clothing</h3>
                <p className="mt-2 text-apple-gray">Modern essentials and layers.</p>
              </div>
            </Link>
            <Link to="/shop?category=Books" className="bg-[#f5f5f7] rounded-apple p-8 min-h-[220px] flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300">
              <div className="text-4xl">📚</div>
              <div>
                <h3 className="text-2xl font-semibold text-apple-dark">Books</h3>
                <p className="mt-2 text-apple-gray">Curated reading for every pace.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
