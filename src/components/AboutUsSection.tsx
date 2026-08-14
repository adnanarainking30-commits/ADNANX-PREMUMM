import React from 'react';
import { Crown, Phone, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_LINK_DIRECT, WHATSAPP_DISPLAY } from '../utils/helpers';

export const AboutUsSection: React.FC = () => {
  return (
    <section id="about-us-section" className="w-full py-10 md:py-16 bg-slate-50 dark:bg-[#08090d] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card */}
        <div className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-md shadow-red-500/20">
              <Crown className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-tight">
                <span className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white">
                  ADNANX
                </span>
                <span className="font-heading font-black text-xl sm:text-2xl text-red-600 dark:text-red-500">
                  PREMIUM
                </span>
              </div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                Digital Store
              </p>
            </div>
          </div>

          <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-8">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              We provide digital tools, AI services, creative software and digital subscriptions.
            </p>
            <p>
              ADNANX PREMIUM Digital Store connects students, creators, freelancers, and businesses with authentic premium access to the world’s leading digital platforms at cost-effective rates.
            </p>
            <p>
              All subscription activations and license invitations are delivered directly with dedicated replacement warranty and full duration customer assistance.
            </p>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              <span>Authentic Digital Subscriptions & Invites</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              <span>Full Duration Replacement Warranty</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              <span>Fast 5-15 Minute Digital Delivery</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              <span>Direct WhatsApp Customer Assistance</span>
            </div>
          </div>

          {/* Contact Box */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Official WhatsApp Contact
              </span>
              <span className="font-heading font-black text-xl text-slate-900 dark:text-white">
                {WHATSAPP_DISPLAY}
              </span>
            </div>

            <a
              id="about-whatsapp-btn"
              href={WHATSAPP_LINK_DIRECT}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Contact On WhatsApp</span>
            </a>
          </div>

          <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center mt-6">
            Disclaimer: All brand names, logos, and trademarks displayed belong to their respective copyright holders and are used strictly for subscription identification purposes.
          </p>

        </div>

      </div>
    </section>
  );
};
