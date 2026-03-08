import Section from "../ui/Section";
import { Brain, Target, LineChart, Cpu, Lightbulb, UserCheck } from "lucide-react";

export default function About() {
  const focusAreas = [
    { icon: Brain, label: "Sales Psychology" },
    { icon: UserCheck, label: "Consumer Behavior" },
    { icon: Target, label: "Brand Positioning" },
    { icon: LineChart, label: "Persuasive Marketing" },
    { icon: Lightbulb, label: "Offer Strategy" },
    { icon: Cpu, label: "AI-Assisted Marketing Insights" }
  ];

  return (
    <Section id="about" className="bg-white/[0.01] border-y border-white/5 relative overflow-hidden">
      {/* Decorative subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-16 space-y-6">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            The <span className="text-primary tracking-tight">Philosophy</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed font-light">
            Marketing is not just about ads or tactics. It’s about understanding <span className="text-white font-medium shadow-white drop-shadow-sm">how people think</span> and <span className="text-white font-medium shadow-white drop-shadow-sm">why they buy</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map((area, index) => (
            <div 
              key={index} 
              className="glass p-6 rounded-2xl flex flex-col items-start gap-4 hover:bg-white/[0.05] hover:border-primary/30 transition-all duration-300 group cursor-default"
            >
              <div className="p-4 bg-primary/10 rounded-xl text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <area.icon size={28} />
              </div>
              <h3 className="font-display font-semibold text-lg tracking-wide">{area.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
