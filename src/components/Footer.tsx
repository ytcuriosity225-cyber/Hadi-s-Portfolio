import { Instagram, Youtube, Phone, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pt-20 pb-10 bg-background relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-16">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl md:text-4xl font-bold mb-4 leading-tight">
              Understanding <span className="text-gradient hover:opacity-80 transition-opacity">why people buy</span> is the foundation of powerful brands.
            </h2>
          </div>
          
          <div className="flex flex-col gap-6 w-full md:w-auto">
            <div className="flex gap-4">
              <a href="https://instagram.com/hadithinkxx" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-white/10 hover:text-primary transition group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://youtube.com/@hadithinkxx" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-white/10 hover:text-[#FF0000] transition group">
                <Youtube size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="tel:+923199706010" className="p-3 glass rounded-full hover:bg-white/10 hover:text-green-400 transition group flex items-center justify-center">
                <Phone size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
            
            <div className="flex flex-col gap-1 items-start md:items-end">
              <a href="tel:+923199706010" className="text-lg font-medium hover:text-primary transition flex items-center gap-1 group">
                +92 319 9706010
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <span className="text-foreground/50 text-sm">@hadithinkxx</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
          <p className="text-foreground/50 text-sm">
            © {new Date().getFullYear()} Hadi Portfolio. All rights reserved.
          </p>
          <div className="text-sm text-foreground/50 flex gap-4">
            <span>Sales Psychology</span>
            <span>•</span>
            <span>Brand Positioning</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
