import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const Store: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">The Collection</h1>
            <p className="text-neutral-400 max-w-2xl mx-auto">
                Browse our extensive catalog of AI-powered tools designed to elevate your business.
            </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="sticky top-24 z-30 bg-neutral-950/90 backdrop-blur py-4 mb-8 border-y border-neutral-800">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                
                {/* Search */}
                <div className="relative w-full md:w-1/3">
                    <input 
                        type="text" 
                        placeholder="Search for tools..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    <svg className="w-5 h-5 text-neutral-500 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>

                {/* Categories */}
                <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                                selectedCategory === cat 
                                ? 'bg-gold-500 text-black' 
                                : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        ) : (
            <div className="text-center py-20">
                <p className="text-neutral-500 text-lg">No products found matching your criteria.</p>
                <button 
                    onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
                    className="mt-4 text-gold-500 underline hover:text-gold-400"
                >
                    Clear filters
                </button>
            </div>
        )}
      </div>
    </div>
  );
};