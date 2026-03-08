"use client";

import Section from "../ui/Section";
import { motion } from "framer-motion";
import { Briefcase, Activity, TrendingUp } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "GO ON TECH",
      role: "Digital Marketing Strategy & Growth",
      period: "Recent",
      icon: Briefcase,
      desc: "Leading digital marketing strategies, applying growth thinking to scale business operations online."
    },
    {
      title: "Meta Ads & Digital Growth",
      role: "Growth Testing & Experimentation",
      period: "Ongoing",
      icon: Activity,
      desc: "Executing rapid Meta Ads experimentation and digital growth testing to find scalable acquisition channels."
    },
    {
      title: "Freelance Brand Strategist",
      role: "Online Business Experimentation",
      period: "Current",
      icon: TrendingUp,
      desc: "Partnering with founders and businesses to engineer premium perception and drive higher conversion rates."
    }
  ];

  return (
    <Section id="experience" className="bg-white/[0.01] border-y border-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-xl text-foreground/70">A track record of strategic growth and continuous experimentation.</p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-8 rounded-2xl flex flex-col md:flex-row gap-6 md:items-center hover:bg-white/[0.04] transition-all duration-300 border-l-4 border-l-transparent hover:border-l-primary group cursor-default"
            >
              <div className="p-5 bg-white/5 rounded-2xl text-white group-hover:bg-primary/20 group-hover:text-primary transition-colors shrink-0">
                <exp.icon size={32} />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h3 className="text-2xl font-bold font-display tracking-tight">{exp.title}</h3>
                  <span className="text-sm font-bold tracking-wider text-secondary bg-secondary/10 px-4 py-1.5 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-lg font-medium text-white/90">{exp.role}</p>
                <p className="text-foreground/70 font-light leading-relaxed">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
