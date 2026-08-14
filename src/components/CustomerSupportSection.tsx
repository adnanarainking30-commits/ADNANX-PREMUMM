import React from 'react';
import { Phone, Clock, ShieldCheck, Zap, MessageSquare } from 'lucide-react';
import { WHATSAPP_LINK_DIRECT, WHATSAPP_DISPLAY } from '../utils/helpers';

export const CustomerSupportSection: React.FC = () => {
  return (
    <section id="customer-support-section" className="w-full py-10 md:py-16 bg-white dark:bg-[#08090d] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Support Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50 text-xs font-bold mb-4">
          <Clock className="w-3.5 h-3.5" />
          <span>24/7 Dedicated Support</span>
        </div>

        {/* Heading */}
        <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2">
          ADNANX PREMIUM SUPPORT
        </h2>

        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto mb-6">
          Have questions about tool activations, warranty claims, or custom agency requirements? Connect with our dedicated support team directly on WhatsApp.
        </p>

        {/* WhatsApp Direct Card */}
        <div className="bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl mx-auto shadow-xs mb-8">
          
          <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-4 shadow-md shadow-emerald-600/20">
            <Phone className="w-7 h-7 fill-white" />
          </div>

          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
            WhatsApp Hotline
          </div>

          <div className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white mb-4 tracking-tight">
            {WHATSAPP_DISPLAY}
          </div>

          <a
            id="chat-on-whatsapp-support-btn"
            href={WHATSAPP_LINK_DIRECT}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-black uppercase tracking-wider rounded-xl shadow-md shadow-emerald-600/25 transition-all hover:scale-105 active:scale-95 cursor-pointer w-full sm:w-auto"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>CHAT ON WHATSAPP</span>
          </a>

        </div>

        {/* Guarantee Points */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800">
            <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">5-15 Min Delivery</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Fast digital credentials</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800">
            <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">Full Warranty</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Replacement guarantee</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800">
            <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">Direct Human Help</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">No automated bot loops</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
