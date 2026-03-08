"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";
import { Crown, Clock, ShieldCheck, Users, Fingerprint, Heart } from "lucide-react";

export default function Psychology() {
  const triggers = [
    { title: "Status Signaling", icon: Crown, desc: "People buy to elevate their perceived position in society." },
    { title: "Fear of Missing Out", icon: Clock, desc: "Urgency and scarcity compel immediate action." },
    { title: "Authority and Trust", icon: ShieldCheck, desc: "Familiarity and expertise lower the psychological barrier to purchase." },
    { title: "Social Proof", icon: Users, desc: "We look to others to validate our own decisions." },
    { title: "Identity-Driven Buying", icon: Fingerprint, desc: "Purchases that align with who we believe we are." },
    { title: "Emotional vs Rational", icon: Heart, desc: "Decisions are made emotionally and justified rationally." }
  ];

  return (
    <Section id="psychology" className="relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            The <span className="text-gradient">Psychology</span> of Buying
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Unlocking the subconscious triggers that drive human decision-making and revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {triggers.map((trigger, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-8 rounded-2xl hover:-translate-y-2 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] transition-all">
                <trigger.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display tracking-wide">{trigger.title}</h3>
              <p className="text-foreground/70 leading-relaxed font-light">{trigger.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
