"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function CurrentWork() {
  return (
    <Section id="work" className="relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Current <span className="text-secondary">Focus</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-secondary to-primary rounded-full hidden md:block" />
            <p className="text-xl text-foreground/70">
              Applying psychological frameworks to scale brand perception and revenue.
            </p>
          </div>
          <a 
            href="https://snail.azzivone.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:text-white transition-colors font-medium group bg-primary/10 px-6 py-3 rounded-full hover:bg-primary/20"
          >
            Visit Live Site 
            <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl overflow-hidden group relative border border-white/10 hover:border-primary/30 transition-colors duration-500"
        >
          <div className="grid md:grid-cols-2 gap-0 relative z-10">
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center space-y-8">
              <div>
                <div className="inline-block px-4 py-1.5 bg-primary/20 text-primary rounded-full text-xs font-bold tracking-widest mb-4">
                  ACTIVE PROJECT
                </div>
                <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">Snail Azzivone</h3>
                <p className="text-lg text-foreground/70 leading-relaxed font-light">
                  Luxury skincare brand strategy focused on emotional storytelling, trust building, and psychology-driven marketing.
                </p>
              </div>
              
              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                  <span className="text-white/90 font-medium">Premium Brand Positioning</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(147,51,234,0.8)]" />
                  <span className="text-white/90 font-medium">Consumer Trust Engineering</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                  <span className="text-white/90 font-medium">Message Persuasion</span>
                </div>
              </div>
            </div>
            
            <div className="bg-[#0a0a0a] relative min-h-[350px] md:min-h-[auto] overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 z-10 mix-blend-overlay" />
              {/* Optional: if there were project assets, they'd go here. Using a generated abstract aesthetic. */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615397323759-42b476eb4cf6?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover:scale-110 group-hover:opacity-50 transition-all duration-[1.5s]" />
              
              <div className="relative z-20 w-32 h-32 md:w-48 md:h-48 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md bg-black/40 shadow-[0_0_50px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_50px_rgba(147,51,234,0.3)] group-hover:border-primary/30 transition-all duration-700">
                <span className="font-display font-light text-2xl md:text-4xl tracking-[0.3em] ml-2 text-white">SNAIL</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
