"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <Section id="home" className="min-h-screen flex items-center justify-center pt-24 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-6">
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              I Turn <span className="text-gradient">Customer Psychology</span> Into Revenue.
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Brand strategist focused on sales psychology, brand positioning, and persuasive marketing systems that transform attention into sales.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a 
              href="#framework" 
              className="group w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-white/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              View My Strategy
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 rounded-full glass font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center"
            >
              Work With Me
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(147,51,234,0.3)] relative group cursor-pointer"
          >
            {/* The actual image path will be set by the user */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40 group-hover:opacity-0 transition-opacity duration-500 z-10 mix-blend-overlay" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/profile.jpg" 
              alt="Hadi - Brand Strategist" 
              className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 bg-secondary/20"
              onError={(e) => {
                e.currentTarget.src = 'https://ui-avatars.com/api/?name=Hadi&background=9333ea&color=fff&size=512';
              }}
            />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
