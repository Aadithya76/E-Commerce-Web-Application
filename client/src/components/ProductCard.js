import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [hover, setHover] = useState(false);

  const handleAddToBag = () => {
    addToCart(product);
  };

  return (
    <motion.article
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4, ease: [0.25,0.46,0.45,0.94] }}
      className="bg-[#f5f5f7] rounded-apple overflow-hidden"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full object-cover aspect-[4/3] rounded-t-apple"
        />
        <div className="absolute top-4 left-4 bg-white/60 text-apple-gray px-3 py-1 rounded-full text-xs font-medium">
          {product.category}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-apple-dark leading-tight">{product.name}</h3>
        <p className="text-sm text-apple-gray line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <div className="text-[21px] font-semibold text-apple-dark">${product.price.toFixed(2)}</div>
          <div className={`text-sm font-medium ${product.stock > 0 ? 'text-apple-dark' : 'text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </div>
        </div>

        <motion.button
          onClick={handleAddToBag}
          whileTap={{ scale: 0.98 }}
          disabled={product.stock === 0}
          animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 8 }}
          transition={{ duration: 0.28 }}
          className="w-full bg-apple-blue text-white rounded-full px-6 py-2.5 text-[17px] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {product.stock > 0 ? 'Add to Bag' : 'Out of Stock'}
        </motion.button>
      </div>
    </motion.article>
  );
}
