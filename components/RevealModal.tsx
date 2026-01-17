
import React, { useState, useEffect } from 'react';
import { NFT } from '../types';
import { generateFortune } from '../services/geminiService';

interface RevealModalProps {
  nft: NFT;
  onClose: () => void;
}

const RevealModal: React.FC<RevealModalProps> = ({ nft, onClose }) => {
  const [fortune, setFortune] = useState("Đang nhận lời chúc từ Thiên Đình...");

  useEffect(() => {
    const fetchFortune = async () => {
      const msg = await generateFortune(nft.name, nft.rarity);
      setFortune(msg);
    };
    fetchFortune();
  }, [nft.name, nft.rarity]);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1f0000]/95 backdrop-blur-xl p-4 overflow-y-auto">
      <div className="relative z-30 w-full max-w-4xl flex flex-col items-center py-10">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-0 right-0 text-white/50 hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-4xl">close</span>
        </button>

        {/* Headline */}
        <div className="mb-8 text-center animate-in fade-in zoom-in duration-700">
          <h1 className="text-white tracking-tight text-4xl md:text-6xl font-black leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Chúc Mừng Năm Mới!
          </h1>
          <p className="text-gold text-xl mt-2 font-bold uppercase tracking-widest italic animate-pulse">Bạn đã nhận được Lộc Xuân!</p>
        </div>

        {/* NFT Card */}
        <div className="group relative perspective-1000 mb-8 animate-in slide-in-from-bottom-20 duration-1000">
          <div className="absolute -inset-10 bg-primary/30 rounded-full blur-[80px] animate-pulse"></div>
          
          <div className="relative w-72 md:w-80 aspect-[3/4] rounded-2xl bg-white p-3 shadow-[0_0_50px_rgba(230,0,38,0.4)] border-4 border-gold overflow-hidden">
             <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e60026_0.5px,transparent_0.5px)] bg-[length:20px_20px]"></div>
             
             <div className="relative h-full w-full flex flex-col bg-background-light rounded-xl border border-gold/30 overflow-hidden">
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-gold text-[#1f0000] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    {nft.rarity}
                  </span>
                </div>
                
                <div className="flex-1 relative bg-gradient-to-b from-primary/10 to-transparent flex items-center justify-center p-6 overflow-hidden">
                   <img 
                    alt={nft.name}
                    src={nft.image} 
                    className="w-full h-full object-contain drop-shadow-2xl scale-125 animate-float"
                   />
                </div>
                
                <div className="bg-white p-5 text-center border-t border-gold/20">
                  <h3 className="text-[#181012] text-2xl font-black tracking-tight">{nft.name}</h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">{nft.subTitle}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Gemini Fortune */}
        <div className="max-w-md w-full text-center mb-10 space-y-4 animate-in fade-in duration-1000 delay-500">
          <div className="bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-md">
            <span className="material-symbols-outlined text-gold text-4xl mb-2">auto_awesome</span>
            <p className="text-white text-lg font-medium italic leading-relaxed">
              "{fortune}"
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 inline-block">
             <span className="text-gold material-symbols-outlined text-xl">payments</span>
             <span className="text-white font-bold text-lg">Ước tính: ${nft.value}.00</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md px-4">
          <button className="flex-1 flex items-center justify-center gap-2 rounded-xl h-14 bg-primary text-white text-base font-bold shadow-2xl hover:brightness-110 active:scale-95 transition-all">
            <span className="material-symbols-outlined">share</span>
            Chia sẻ may mắn
          </button>
          <button 
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl h-14 bg-white/10 text-white border border-white/30 backdrop-blur-md text-base font-bold hover:bg-white/20 transition-all active:scale-95"
          >
            Tiếp tục mở
          </button>
        </div>
      </div>
    </div>
  );
};

export default RevealModal;
