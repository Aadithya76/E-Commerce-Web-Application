import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { productAPI } from '../api/endpoints';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await productAPI.getById(id);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [id]);

  if (!product) return <div className="max-w-7xl mx-auto px-8 py-24">Loading...</div>;

  return (
    <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="max-w-7xl mx-auto px-8 py-24">
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="sticky top-24">
          <div className="bg-white p-8 rounded-apple">
            <img src={product.image} alt={product.name} className="w-full object-contain" />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-semibold text-apple-dark">{product.name}</h1>
          <div className="text-[21px] mt-4 text-apple-gray">{product.category}</div>
          <div className="text-[21px] font-medium text-apple-dark mt-6">${product.price.toFixed(2)}</div>

          <div className="flex items-center gap-4 mt-6">
            <div className="flex gap-3 items-center">
              {product.colors?.map((c) => (
                <button key={c} className={`w-6 h-6 rounded-full`} style={{background: c}} aria-label={c}></button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-[17px] leading-7 text-apple-dark">{product.description}</p>

          <div className="mt-8 flex gap-4">
            <motion.button whileTap={{ scale: 0.97 }} onClick={() => addToCart(product)} className="rounded-full bg-apple-blue text-white px-6 py-2.5 text-[17px]">Add to Bag</motion.button>
            <button className="rounded-full border border-[rgba(0,0,0,0.08)] px-6 py-2.5">Favorite</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
