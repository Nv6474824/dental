'use client';

import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed right-6 bottom-6 lg:right-10 lg:bottom-10 w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-slate-800 transition-transform hover:scale-105 z-40 ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open AI Assistant"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed right-4 bottom-20 lg:right-10 lg:bottom-10 w-80 sm:w-96 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] z-50 overflow-hidden border border-slate-100 flex flex-col h-[500px] max-h-[80vh]"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
              <div>
                <h3 className="text-playfair font-semibold text-lg">AI Assistant</h3>
                <p className="text-xs text-slate-300">Dental Assistant</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="text-blue-600 font-bold text-xs">AI</span>
                </div>
                <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-sm text-sm text-slate-600 shadow-sm">
                  Hello! I'm your Himanshu Dental Care assistant. How can I help you today?
                </div>
              </div>
              <div className="flex items-start space-x-3 flex-row-reverse space-x-reverse">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                  <span className="text-slate-600 font-bold text-xs">U</span>
                </div>
                <div className="bg-slate-900 text-white p-3 rounded-2xl rounded-tr-sm text-sm shadow-sm">
                  Do you offer dental implants?
                </div>
              </div>
               <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="text-blue-600 font-bold text-xs">AI</span>
                </div>
                <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-sm text-sm text-slate-600 shadow-sm">
                  Yes, we specialize in premium dental implants. They are a permanent, natural-looking solution. Would you like to book a consultation?
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex items-center space-x-2 bg-slate-50 rounded-full px-4 py-2 border border-slate-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
                <input 
                  type="text" 
                  placeholder="Ask me anything..." 
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
                <button className="text-blue-600 p-1 hover:bg-blue-50 rounded-full transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-center text-slate-400 mt-2 leading-relaxed">This assistant provides general information only and is not a medical diagnosis. Please consult Dr. Himanshu Verma for professional advice.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
