import React, { useState } from 'react';
import { MessageCircle, X, Send, ShieldCheck, PhoneCall, Sparkles } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../utils/helpers';

export const WhatsAppChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickQuestions = [
    'Is Google AI Pro Gemini 2.0 currently in stock?',
    'What are the payment details for JazzCash / EasyPaisa?',
    'How do I activate CapCut Pro on my PC and phone?',
    'How does the 100% replacement warranty work?'
  ];

  const handleSend = (textToSend?: string) => {
    const message = textToSend || customMsg || 'Hello Adnan bhai, I am browsing your ADNANX PREMIUM store and want to place an order.';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Pop-up Chat Assistant Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#0f1117] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="p-4 bg-emerald-700 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-900 border-2 border-emerald-400 flex items-center justify-center font-bold text-sm">
                  AX
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-emerald-700"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">ADNANX WhatsApp Helpdesk</h4>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  Typically replies in under 3 minutes
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-emerald-600 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 space-y-3 bg-[#0d0f14] max-h-72 overflow-y-auto text-xs">
            <div className="bg-neutral-800/90 text-neutral-200 p-3 rounded-xl rounded-tl-none border border-white/5 space-y-1">
              <p className="font-semibold text-white">Assalam-o-Alaikum! 👋</p>
              <p>Welcome to ADNANX PREMIUM. Need quick pricing, payment details, or instant account activation?</p>
              <p className="text-[10px] text-emerald-400 font-bold pt-1">
                Official Hotline: {WHATSAPP_DISPLAY}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] text-neutral-400 font-medium">Frequently Asked:</div>
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="w-full text-left p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-white/5 text-neutral-300 hover:text-white transition-colors text-[11px] flex items-center justify-between group cursor-pointer"
                >
                  <span className="truncate pr-2">{q}</span>
                  <Send className="w-3 h-3 text-neutral-500 group-hover:text-emerald-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input Footer */}
          <div className="p-3 bg-[#12151b] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 bg-neutral-950 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={() => handleSend()}
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-xs sm:text-sm shadow-2xl shadow-emerald-950/80 transition-all hover:scale-105 active:scale-95 border border-emerald-400/30 cursor-pointer"
        aria-label="WhatsApp Support"
      >
        <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
        <span className="hidden sm:inline">WhatsApp Helpdesk</span>
      </button>

    </div>
  );
};
