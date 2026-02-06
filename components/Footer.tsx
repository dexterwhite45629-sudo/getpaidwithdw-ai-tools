import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
             <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-700 rounded flex items-center justify-center">
                    <span className="text-black font-bold text-sm">dw</span>
                </div>
                <span className="font-bold text-lg text-white">GetPaidWithDW</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Premium AI tools for the modern digital entrepreneur. 
              Automate, scale, and succeed with our curated selection of software.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-500 font-bold uppercase tracking-wider mb-4 text-sm">Platform</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li><a href="#/" className="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#/store" className="hover:text-gold-400 transition-colors">Store</a></li>
              <li><a href="#/about" className="hover:text-gold-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-gold-500 font-bold uppercase tracking-wider mb-4 text-sm">Legal</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li><span className="cursor-pointer hover:text-gold-400 transition-colors">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-gold-400 transition-colors">Terms of Service</span></li>
              <li><span className="cursor-pointer hover:text-gold-400 transition-colors">Affiliate Disclaimer</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} GetPaidWithDW. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Built with Gemini & React</p>
        </div>
      </div>
    </footer>
  );
};