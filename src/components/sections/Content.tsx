"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";
import { Instagram, Youtube, Play, ArrowUpRight } from "lucide-react";

export default function Content() {
  return (
    <Section id="content" className="relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Content & <span className="text-primary">Personal Brand</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <p className="text-xl text-foreground/70 leading-relaxed max-w-lg">
              Deconstructing the minds of consumers. I create content focused on marketing strategy, business growth, and the psychology of decision-making.
            </p>
            
            <div className="flex gap-4 pt-4">
              <a 
                href="https://instagram.com/hadithinkxx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 glass rounded-full hover:bg-white/10 hover:border-white/20 transition-all group"
              >
                <Instagram size={20} className="text-primary group-hover:scale-110 transition-transform" />
                <span className="font-medium">@hadithinkxx</span>
                <ArrowUpRight size={16} className="text-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href="https://youtube.com/@hadithinkxx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 glass rounded-full hover:bg-white/10 hover:border-white/20 transition-all group"
              >
                <Youtube size={20} className="text-[#FF0000] group-hover:scale-110 transition-transform" />
                <span className="font-medium">YouTube</span>
                <ArrowUpRight size={16} className="text-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Visual representation of content */}
            <a href="https://youtube.com/@hadithinkxx" target="_blank" rel="noopener noreferrer" className="block aspect-video glass rounded-3xl border border-white/10 overflow-hidden relative group cursor-pointer flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-10 mix-blend-overlay" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700" />
              
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center z-20 group-hover:bg-white/20 transition-colors group-hover:scale-110 duration-300">
                <Play size={32} className="text-white fill-white ml-2" />
              </div>
            </a>
            
            {/* Floating elements */}
            <div className="absolute -bottom-6 -left-6 glass px-6 py-4 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse" />
              <span className="font-bold text-sm tracking-widest">LIVE INSIGHTS</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
