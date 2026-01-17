
import React from 'react';
import { ENVELOPES } from '../constants';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ShoppingBag, LayoutGrid, Ticket } from 'lucide-react';

interface GachaHomeProps {
  onOpen: () => void;
  tickets: number;
}

const GachaHome: React.FC<GachaHomeProps> = ({ onOpen, tickets }) => {
  return (
    <div className="festive-gradient min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-12 px-6 overflow-hidden">
      <div className="max-w-[800px] w-full text-center space-y-6 mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="text-primary text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none">
          Gacha Lì Xì
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-lg mx-auto leading-relaxed">
          Mở bao lì xì, rinh linh vật Chibi độc bản và nhận lời chúc may mắn từ Thiên Đình.
        </p>
        
        <div className="inline-flex items-center bg-white/50 backdrop-blur border rounded-full px-6 py-2 shadow-sm">
          <Ticket className="h-5 w-5 text-primary mr-2" />
          <span className="font-bold">Lượt mở: <span className="text-primary text-xl ml-1">{tickets}</span></span>
        </div>
      </div>

      <div className="max-w-[1100px] w-full grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16">
        {ENVELOPES.map((env, idx) => (
          <div 
            key={env.id} 
            className={`group relative cursor-pointer transition-all hover:-translate-y-4 ${idx % 2 !== 0 ? 'mt-8' : ''}`}
            onClick={onOpen}
          >
            <div className="relative aspect-[2/3] w-full rounded-2xl bg-primary shadow-2xl overflow-hidden border-2 border-gold/40">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/gold-dust.png')]"></div>
              <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center border border-gold/40 backdrop-blur-sm">
                   <span className="text-gold text-4xl">福</span>
                </div>
                <span className="text-white font-black text-xl tracking-widest uppercase">{env.label}</span>
                <div className="absolute bottom-6 flex flex-col items-center">
                   <div className="h-12 w-12 rounded-full border border-gold/30 flex items-center justify-center">
                     <span className="text-gold font-bold text-2xl">{env.symbol}</span>
                   </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-4 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
        <Button size="lg" variant="outline" className="min-w-[200px] rounded-xl h-14 border-2">
          <ShoppingBag className="mr-2 h-5 w-5" />
          Mua lượt
        </Button>
        <Button size="lg" variant="default" className="min-w-[200px] rounded-xl h-14 shadow-xl shadow-primary/20">
          <LayoutGrid className="mr-2 h-5 w-5" />
          Xem Bộ Sưu Tập
        </Button>
      </div>
    </div>
  );
};

export default GachaHome;
