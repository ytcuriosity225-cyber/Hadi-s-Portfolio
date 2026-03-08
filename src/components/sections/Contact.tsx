"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <Section id="contact" className="relative">
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl lg:text-5xl font-bold leading-tight">
            Let's Turn Your Brand Into a <br className="hidden md:block"/>
            <span className="text-gradient">Revenue Machine.</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto pt-4 font-light">
            If you're ready to engineer premium perception and scale with psychology-driven strategy, reach out below.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-8 md:p-12 rounded-[2rem] border border-white/10"
        >
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground/80 pl-1 tracking-wide">Name</label>
                <input type="text" id="name" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 focus:bg-white/[0.02] transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="brand" className="text-sm font-medium text-foreground/80 pl-1 tracking-wide">Brand / Company</label>
                <input type="text" id="brand" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 focus:bg-white/[0.02] transition-colors" placeholder="Your Brand" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="revenue" className="text-sm font-medium text-foreground/80 pl-1 tracking-wide">Monthly Revenue Range</label>
              <select id="revenue" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 focus:bg-white/[0.02] transition-colors appearance-none text-white/80">
                <option value="" disabled selected>Select revenue range</option>
                <option value="0-10k">$0 - $10,000</option>
                <option value="10k-50k">$10,000 - $50,000</option>
                <option value="50k-100k">$50,000 - $100,000</option>
                <option value="100k+">$100,000+</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="challenge" className="text-sm font-medium text-foreground/80 pl-1 tracking-wide">Biggest Marketing Challenge</label>
              <input type="text" id="challenge" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 focus:bg-white/[0.02] transition-colors" placeholder="e.g. Low conversion rates, Brand perception" />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground/80 pl-1 tracking-wide">Message</label>
              <textarea id="message" rows={4} className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 focus:bg-white/[0.02] transition-colors resize-none" placeholder="Tell me more about your goals..."></textarea>
            </div>

            <div className="pt-6 flex flex-col md:flex-row gap-6 items-center">
              <button 
                type="button" 
                className="w-full md:w-auto px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/90 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)]"
              >
                Send Message
              </button>
              <div className="flex items-center gap-4 w-full md:w-auto overflow-hidden">
                <div className="h-px bg-white/10 flex-1 md:hidden" />
                <span className="text-foreground/50 text-sm italic">Or connect directly via</span>
                <div className="h-px bg-white/10 flex-1 md:hidden" />
              </div>
              <a 
                href="https://wa.me/923199706010" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full md:w-auto px-10 py-4 glass text-[#25D366] font-bold rounded-full hover:bg-white/10 hover:border-[#25D366]/30 transition-all flex justify-center items-center gap-3"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                WhatsApp Me
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
