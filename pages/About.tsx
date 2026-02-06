import React from 'react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-16 text-center">
            <span className="text-gold-500 uppercase tracking-widest font-bold text-sm mb-2 block">Our Mission</span>
            <h1 className="text-5xl font-bold text-white mb-6">Redefining Digital Success</h1>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 md:p-12 space-y-8 text-neutral-300 leading-relaxed text-lg">
            <p>
                Welcome to <strong className="text-white">Getpaidwithdw</strong>. We are a premier digital marketplace dedicated to arming entrepreneurs, creators, and business owners with the most advanced AI tools available today.
            </p>

            <p>
                In an era where technology moves faster than ever, staying ahead of the curve isn't just an advantage—it's a necessity. We scour the digital landscape to find high-impact software solutions that automate the mundane, accelerate growth, and generate real wealth.
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
                <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-800">
                    <h3 className="text-xl font-bold text-gold-500 mb-2">Faceless Freedom</h3>
                    <p className="text-sm text-neutral-400">
                        We believe in the power of the product, not the personality. Our faceless brand philosophy ensures that the focus remains 100% on the utility and value of the tools we provide.
                    </p>
                </div>
                <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-800">
                    <h3 className="text-xl font-bold text-gold-500 mb-2">Curated Quality</h3>
                    <p className="text-sm text-neutral-400">
                        We don't just list everything. We select tools that offer genuine ROI, robust features, and user-friendly interfaces for maximum efficiency.
                    </p>
                </div>
            </div>

            <p>
                Whether you are looking to dominate SEO with <em>RankBamboo</em>, create viral content with <em>Viral Toon AI</em>, or automate your sales with <em>ZapAgent</em>, our store is your gateway to the next level of digital entrepreneurship.
            </p>

            <div className="pt-8 text-center">
                <Link 
                    to="/store" 
                    className="inline-block bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gold-500 transition-colors duration-300"
                >
                    Browse Our Tools
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};