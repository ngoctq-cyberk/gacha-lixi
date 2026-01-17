
import React from 'react';
import { ViewType, Rarity } from '../types';
import { NFT_DATA, PROBABILITIES } from '../constants';

interface OddsProps {
  setView: (view: ViewType) => void;
}

const Odds: React.FC<OddsProps> = ({ setView }) => {
  return (
    <div className="bg-[#fff7f0] min-h-screen flex flex-col items-center py-12 px-4 md:px-10 lg:px-40">
      <div className="w-full max-w-[1000px] bg-white border border-gray-100 rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12 border-b border-gray-100 relative">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <span className="material-symbols-outlined text-[200px] text-primary font-thin">verified_user</span>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-primary font-bold tracking-widest text-xs uppercase italic">Transparency Protocol</span>
                <div className="h-px flex-1 bg-primary/10"></div>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-[#181012] leading-none tracking-tight mb-6">
                Tier & Probability
              </h1>
              <p className="text-[#8d5e66] text-xl max-w-xl">
                Hệ thống quay thưởng minh bạch được xác thực trên On-chain. Hãy cùng tìm hiểu cơ hội trúng linh vật may mắn của bạn.
              </p>
            </div>
            <button 
              onClick={() => setView('GACHA')}
              className="flex items-center gap-2 bg-gray-100 text-[#181012] text-sm font-bold px-8 py-4 rounded-2xl hover:bg-primary/10 transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Quay lại Game
            </button>
          </div>
        </div>

        <div className="flex flex-wrap border-b border-gray-100 bg-gray-50/50">
          <div className="flex-1 min-w-[200px] border-r border-gray-100 p-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">database</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Cung ứng</p>
              <p className="text-2xl font-black">10,000 NFT</p>
            </div>
          </div>
          <div className="flex-1 min-w-[200px] border-r border-gray-100 p-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">security</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Thuật toán</p>
              <p className="text-2xl font-black">Chainlink VRF</p>
            </div>
          </div>
          <div className="flex-1 min-w-[200px] p-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Độ tin cậy</p>
              <p className="text-2xl font-black">100% On-chain</p>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-left text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
                  <th className="pb-6 px-4">Linh vật (Tier)</th>
                  <th className="pb-6 px-4 text-center">Hình ảnh</th>
                  <th className="pb-6 px-4">Số lượng</th>
                  <th className="pb-6 px-4">Độ hiếm</th>
                  <th className="pb-6 px-4 text-right">Xác suất trúng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {NFT_DATA.map((nft) => (
                  <tr key={nft.id} className="group hover:bg-primary/[0.02] transition-colors">
                    <td className="py-6 px-4">
                      <div className="flex flex-col">
                        <span className="font-black text-xl text-[#181012]">{nft.name}</span>
                        <span className="text-xs text-[#8d5e66] italic">{nft.subTitle}</span>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/5 border-2 border-primary/10 p-2">
                        <img src={nft.image} alt={nft.name} className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500" />
                      </div>
                    </td>
                    <td className="py-6 px-4 font-mono font-bold text-lg">{nft.total}</td>
                    <td className="py-6 px-4">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        nft.rarity === Rarity.EXOTIC ? 'bg-gold text-black' :
                        nft.rarity === Rarity.LEGENDARY ? 'bg-orange-600 text-white' :
                        nft.rarity === Rarity.RARE ? 'bg-primary text-white' :
                        nft.rarity === Rarity.UNCOMMON ? 'bg-blue-600 text-white' : 'bg-gray-400 text-white'
                      }`}>
                        {nft.rarity}
                      </span>
                    </td>
                    <td className="py-6 px-4 text-right">
                      <div className="inline-flex items-center gap-2 bg-primary/5 text-primary px-5 py-2 rounded-2xl border border-primary/10">
                        <span className="font-black text-xl">{(PROBABILITIES[nft.rarity] * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-gray-50 p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-gray-100">
          <div className="flex items-center gap-4 text-gray-500 text-sm">
            <span className="material-symbols-outlined text-primary">info</span>
            <p>Xác suất được cố định và tính toán dựa trên thuật toán ngẫu nhiên minh bạch.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-black uppercase tracking-widest text-[#181012]">Smart Contract Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Odds;
