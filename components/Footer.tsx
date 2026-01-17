
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-primary/10 py-8 px-6 md:px-20">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-center gap-4">
          <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Người chơi online</p>
            <p className="text-xl font-bold">1,284</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="size-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            <span className="material-symbols-outlined">stars</span>
          </div>
          <div>
            <p className="text-sm text-gray-500">NFT đã được mở</p>
            <p className="text-xl font-bold">45,902</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">history</span>
          </div>
          <div className="overflow-hidden">
            <p className="text-sm text-gray-500">Hoạt động mới nhất</p>
            <p className="text-sm font-semibold text-primary truncate">User 0x4f... vừa mở NFT Thiên Phúc!</p>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-xs">© 2024 Tet Gacha NFT. Chúc Mừng Năm Mới!</p>
      </div>
    </footer>
  );
};

export default Footer;
