import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/10 flex flex-col h-full">
      {/* Image Placeholder - Links to Detail Page */}
      <Link to={`/product/${product.id}`} className="block h-48 w-full overflow-hidden bg-neutral-800 relative cursor-pointer">
         <img 
            src={`https://picsum.photos/seed/${product.id}/400/300`} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
            loading="lazy"
         />
         <div className="absolute top-2 right-2 bg-black/80 backdrop-blur text-gold-400 text-xs font-bold px-2 py-1 rounded border border-gold-500/30">
            {product.category}
         </div>
         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white font-bold border border-white px-4 py-2 rounded-full backdrop-blur-sm">View Details</span>
         </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="block">
            <h3 className="text-xl font-bold text-white mb-2 hover:text-gold-400 transition-colors">
            {product.name}
            </h3>
        </Link>
        <p className="text-neutral-400 text-sm mb-6 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-white">
            {product.price}
          </span>
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-500 hover:bg-gold-400 text-black font-bold py-2 px-6 rounded-lg transition-colors duration-200 text-sm uppercase tracking-wide"
          >
            Purchase
          </a>
        </div>
      </div>
    </div>
  );
};