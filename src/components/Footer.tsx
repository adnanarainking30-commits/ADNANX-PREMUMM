import React from 'react';
import { Crown, Phone, ArrowUp } from 'lucide-react';
import { ProductCategory } from '../types';
import { WHATSAPP_DISPLAY, WHATSAPP_LINK_DIRECT } from '../utils/helpers';
import { ActivePage } from './Header';

interface FooterProps {
  onNavigate: (page: ActivePage, category?: ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-white dark:bg-[#07080b] border-t border-slate-200 dark:border-slate-800/80 pt-10 pb-8 text-slate-600 dark:text-slate-400 text-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white shadow-xs">
                <Crown className="w-4 h-4 fill-white" />
              </div>
              <div className="flex items-center gap-1 leading-none">
                <span className="font-heading font-black text-base text-slate-900 dark:text-white">
                  ADNANX
                </span>
                <span className="font-heading font-black text-base text-red-600 dark:text-red-500">
                  PREMIUM
                </span>
              </div>
            </div>

            <p className="font-bold text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              DIGITAL STORE
            </p>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              Premium AI tools, creative software, learning platforms, and digital subscriptions with fast delivery and replacement warranty.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-black text-slate-900 dark:text-white uppercase text-xs tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'all')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('categories')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('offers')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  Offers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('support')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Categories & Intent Pages */}
          <div>
            <h4 className="font-heading font-black text-slate-900 dark:text-white uppercase text-xs tracking-wider mb-3">
              Tools & Categories
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button
                  onClick={() => onNavigate('ai-tools')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  🤖 AI Tools & Coding
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ai-video-tools')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  🎬 AI Video Tools
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ai-voice-tools')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  🎙️ AI Voice & Audio Tools
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('design-tools')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  🎨 Design & Editing Software
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('education-tools')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  📚 Education & Pro Tools
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('streaming-services')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  🎵 Streaming Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('digital-subscriptions')}
                  className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer text-left"
                >
                  ⭐ Digital Subscriptions
                </button>
              </li>
            </ul>
          </div>

          {/* WhatsApp Direct Contact */}
          <div>
            <h4 className="font-heading font-black text-slate-900 dark:text-white uppercase text-xs tracking-wider mb-3">
              WhatsApp Support
            </h4>
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Direct Helpline</div>
                <div className="font-heading font-black text-base text-slate-900 dark:text-white">
                  {WHATSAPP_DISPLAY}
                </div>
              </div>

              <a
                href={WHATSAPP_LINK_DIRECT}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all text-center cursor-pointer"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Reseller Disclaimer */}
        <div className="py-5 border-b border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed text-center sm:text-left">
          <p>
            <span className="font-bold text-slate-700 dark:text-slate-300">Disclaimer: </span>
            ADNANX PREMIUM is an independent digital services reseller/store. Product names and trademarks belong to their respective owners. We are not affiliated with or endorsed by third-party brands unless explicitly stated.
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} <span className="font-bold text-slate-800 dark:text-slate-200">ADNANX PREMIUM</span>. Digital Store. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#141824] border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-[#1c2234] transition-all cursor-pointer font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
