import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gold-500 mb-4">Product Not Found</h2>
          <Link to="/store" className="text-white hover:text-gold-400 underline">Back to Store</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 pb-20">
      {/* Breadcrumb / Back Navigation */}
      <div className="bg-neutral-900 border-b border-neutral-800 py-4">
        <div className="container mx-auto px-4">
           <button onClick={() => navigate(-1)} className="text-neutral-400 hover:text-gold-500 text-sm flex items-center gap-2 transition-colors">
             &larr; Back to Store
           </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image Section */}
                <div className="relative h-96 md:h-auto bg-neutral-800">
                     <img 
                        src={`https://picsum.photos/seed/${product.id}/800/600`} 
                        alt={product.name}
                        className="w-full h-full object-cover opacity-90"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-60"></div>
                </div>

                {/* Details Section */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-gold-500/10 text-gold-500 border border-gold-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            {product.category}
                        </span>
                        <span className="text-neutral-500 text-xs uppercase tracking-wider">Digital Download</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{product.name}</h1>
                    
                    <p className="text-lg text-neutral-300 leading-relaxed mb-8">
                        {product.description}
                    </p>

                    <div className="border-t border-neutral-800 pt-8 mt-auto">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div>
                                <span className="block text-neutral-500 text-sm mb-1">Price</span>
                                <span className="text-4xl font-bold text-gold-500">{product.price}</span>
                            </div>
                            
                            <a 
                                href={product.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-black font-bold text-lg py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/20 text-center"
                            >
                                Buy Now
                            </a>
                        </div>
                        <p className="text-center sm:text-right mt-4 text-xs text-neutral-500">
                            Secure checkout provided by our partner platform.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Additional "Benefits" Section (Static Placeholder for layout completeness) */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-xl">
                <h3 className="text-gold-500 font-bold mb-2">Instant Delivery</h3>
                <p className="text-sm text-neutral-400">Receive your access credentials immediately after purchase via email.</p>
            </div>
             <div className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-xl">
                <h3 className="text-gold-500 font-bold mb-2">Secure Transaction</h3>
                <p className="text-sm text-neutral-400">Your payment information is encrypted and processed securely.</p>
            </div>
             <div className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-xl">
                <h3 className="text-gold-500 font-bold mb-2">24/7 Support</h3>
                <p className="text-sm text-neutral-400">Our support team is ready to assist you with any installation questions.</p>
            </div>
        </div>
      </div>
    </div>
  );
};