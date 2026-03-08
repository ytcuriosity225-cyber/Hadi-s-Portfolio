"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";

export default function Framework() {
  const pillars = [
    { num: "01", title: "Perception", desc: "Building trust and premium brand perception." },
    { num: "02", title: "Persuasion", desc: "Crafting messaging that resonates with the human mind." },
    { num: "03", title: "Positioning", desc: "Making a brand stand out in a crowded market." },
    { num: "04", title: "Purchase Trigger", desc: "Using urgency, scarcity, and emotional drivers to convert." }
  ];

  return (
    <Section id="framework" className="bg-white/[0.01] border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20 space-y-6">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            The Psychological <span className="text-primary tracking-tight">Growth System</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xl text-foreground/70">A proven framework to engineer market dominance.</p>
        </div>

        <div className="relative py-10">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[25%] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-10" />
          
          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex flex-col items-center text-center space-y-6 group"
              >
                <div className="w-20 h-20 rounded-full glass flex items-center justify-center text-3xl font-display font-bold text-white group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-primary group-hover:border-primary/50 transition-all duration-300 shadow-[0_0_30px_rgba(147,51,234,0.15)] overflow-hidden relative">
                  <span className="relative z-10">{pillar.num}</span>
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display tracking-wide mb-3">{pillar.title}</h3>
                  <p className="text-foreground/70 leading-relaxed max-w-[280px] mx-auto font-light">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
