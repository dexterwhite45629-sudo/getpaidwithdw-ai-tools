import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { generateHeroImage, generateImage } from '../services/geminiService';
import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC = () => {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [secondaryImage, setSecondaryImage] = useState<string | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);

  useEffect(() => {
    const fetchImages = async () => {
      setLoadingImage(true);
      // Load hero and a secondary abstract image in parallel
      const [img1, img2] = await Promise.all([
        generateHeroImage(),
        generateImage('Futuristic black and gold geometric shapes floating in void, bokeh effect, depth of field, 8k, luxury tech aesthetic, dark mode style.')
      ]);
      
      if (img1) setHeroImage(img1);
      if (img2) setSecondaryImage(img2);
      setLoadingImage(false);
    };
    fetchImages();
  }, []);

  // Featured products (first 3)
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden border-b border-neutral-800">
        {/* Background Image Area */}
        <div className="absolute inset-0 z-0">
            {loadingImage ? (
                <div className="w-full h-full bg-neutral-900 animate-pulse flex items-center justify-center">
                    <p className="text-gold-500 font-mono text-sm">Generating AI Visualizations...</p>
                </div>
            ) : heroImage ? (
                <div className="relative w-full h-full">
                     <img 
                        src={heroImage} 
                        alt="AI Generated Abstract Gold" 
                        className="w-full h-full object-cover opacity-60"
                     />
                     <div className="absolute bottom-4 right-4 text-[10px] text-gold-500/50 uppercase tracking-widest border border-gold-500/20 px-2 py-1 rounded">
                        Generated with Gemini 2.5 Flash Image
                     </div>
                </div>
            ) : (
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-black opacity-80" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-600 animate-fade-in">
                Unlock Digital Wealth
            </h1>
            <p className="text-lg md:text-2xl text-neutral-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                Empower your business with elite AI tools. Automate your workflow, scale your reach, and dominate your niche with our curated software collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                    to="/store" 
                    className="bg-gold-500 text-black font-bold py-4 px-10 rounded-full hover:bg-gold-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-gold-500/20"
                >
                    Explore Store
                </Link>
                <Link 
                    to="/about" 
                    className="border border-neutral-700 bg-neutral-900/50 backdrop-blur text-white font-bold py-4 px-10 rounded-full hover:bg-neutral-800 transition-all duration-300"
                >
                    Learn More
                </Link>
            </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-neutral-950">
        <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Featured Tools</h2>
                    <p className="text-neutral-400">Top picks for this month</p>
                </div>
                <Link to="/store" className="text-gold-500 hover:text-gold-400 text-sm font-bold uppercase tracking-wider">
                    View All &rarr;
                </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
      </section>

      {/* Trust/Faceless Brand Section with Secondary AI Image */}
      <section className="relative py-20 border-t border-neutral-900 bg-neutral-900/30 overflow-hidden">
           {/* Decorative Background */}
           {secondaryImage && (
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                     <img src={secondaryImage} className="w-full h-full object-cover" alt="" />
                </div>
           )}

          <div className="container mx-auto px-4 text-center relative z-10">
              <h2 className="text-gold-500 font-bold tracking-widest uppercase mb-4 text-sm">Why Choose Us</h2>
              <h3 className="text-3xl font-bold text-white mb-12">Anonymous Excellence. Verified Results.</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950/80 backdrop-blur hover:border-gold-500/30 transition-colors">
                      <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                      </div>
                      <h4 className="text-xl font-bold mb-2">Vetted Quality</h4>
                      <p className="text-neutral-400 text-sm">Every tool in our store is tested for performance and reliability.</p>
                  </div>
                   <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950/80 backdrop-blur hover:border-gold-500/30 transition-colors">
                      <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 22.5 12 13.5H3.75z" />
                        </svg>
                      </div>
                      <h4 className="text-xl font-bold mb-2">Instant Access</h4>
                      <p className="text-neutral-400 text-sm">Get your download links immediately after purchase.</p>
                  </div>
                   <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950/80 backdrop-blur hover:border-gold-500/30 transition-colors">
                      <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                      </div>
                      <h4 className="text-xl font-bold mb-2">Secure Payments</h4>
                      <p className="text-neutral-400 text-sm">Transactions handled through world-class secure gateways.</p>
                  </div>
              </div>
          </div>
      </section>
    </div>
  );
};