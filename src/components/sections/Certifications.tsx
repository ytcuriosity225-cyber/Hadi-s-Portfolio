"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

export default function Certifications() {
  const images = [
    { title: "Psychology-Driven Marketing", file: "/certs/cert1.png" },
    { title: "Introduction to E-commerce Management", file: "/certs/cert2.png" }
  ];
  
  const documents = [
    { title: "Social Media Marketing", file: "/certs/cert3.pdf" },
    { title: "The Art of Sales: Fundamentals", file: "/certs/cert4.pdf" },
    { title: "Circular Economy", file: "/certs/cert5.pdf" }
  ];

  return (
    <Section id="certifications" className="bg-white/[0.01] border-y border-white/5 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Professional <span className="text-primary">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {images.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="glass rounded-3xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="relative aspect-[4/3] w-full bg-[#030305] p-6 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cert.file} alt={cert.title} className="max-h-full w-auto object-contain shadow-2xl group-hover:scale-105 transition-transform duration-700 relative z-10" />
              </div>
              <div className="p-6 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-medium text-lg leading-tight pr-4">{cert.title}</h3>
                  <a href={cert.file} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors shrink-0">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="grid sm:grid-cols-3 gap-6">
          {documents.map((cert, i) => (
             <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
            >
              <a 
                href={cert.file} 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass p-6 rounded-2xl border border-white/5 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300 group flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors shrink-0">
                  <FileText size={20} className="text-foreground/70 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-display text-sm md:text-base font-medium leading-tight group-hover:text-white transition-colors">{cert.title}</h3>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </Section>
  );
}
