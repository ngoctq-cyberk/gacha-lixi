
import React, { useState, useCallback, useEffect } from 'react';
import { ViewType, UserState, NFT, Rarity } from './types';
import { NFT_DATA, PROBABILITIES } from './constants';
import GachaHome from './views/GachaHome';
import Collection from './views/Collection';
import Inventory from './views/Inventory';
import Odds from './views/Odds';
import RevealModal from './components/RevealModal';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('GACHA');
  const [userState, setUserState] = useState<UserState>({
    tickets: 5,
    ownedNFTIds: [],
    totalValue: 0
  });
  const [revealedNFT, setRevealedNFT] = useState<NFT | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);

  const handleOpenLiXi = useCallback(() => {
    if (userState.tickets <= 0) {
      alert("Bạn đã hết lượt mở! Hãy mua thêm lượt.");
      return;
    }

    setIsRevealing(true);
    
    // Weighted random selection
    const rand = Math.random();
    let cumulative = 0;
    let selectedRarity = Rarity.COMMON;

    for (const [rarity, prob] of Object.entries(PROBABILITIES)) {
      cumulative += prob;
      if (rand <= cumulative) {
        selectedRarity = rarity as Rarity;
        break;
      }
    }

    const availableInRarity = NFT_DATA.filter(n => n.rarity === selectedRarity);
    const winNFT = availableInRarity[Math.floor(Math.random() * availableInRarity.length)];

    setTimeout(() => {
      setRevealedNFT(winNFT);
      setUserState(prev => ({
        ...prev,
        tickets: prev.tickets - 1,
        ownedNFTIds: [...prev.ownedNFTIds, winNFT.id],
        totalValue: prev.totalValue + winNFT.value
      }));
      setIsRevealing(false);
    }, 1500); // Simulate "opening" animation delay
  }, [userState.tickets]);

  const handleCloseReveal = () => {
    setRevealedNFT(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light">
      <Header currentView={currentView} setView={setCurrentView} tickets={userState.tickets} />
      
      <main className="flex-1">
        {currentView === 'GACHA' && <GachaHome onOpen={handleOpenLiXi} tickets={userState.tickets} />}
        {currentView === 'COLLECTION' && <Collection ownedIds={userState.ownedNFTIds} totalValue={userState.totalValue} />}
        {currentView === 'INVENTORY' && <Inventory />}
        {currentView === 'ODDS' && <Odds setView={setCurrentView} />}
      </main>

      <Footer />

      {/* Reveal Overlay */}
      {revealedNFT && (
        <RevealModal nft={revealedNFT} onClose={handleCloseReveal} />
      )}

      {/* Loading Overlay for Gacha */}
      {isRevealing && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-32 bg-primary border-4 border-gold rounded-xl mx-auto mb-6 animate-bounce flex items-center justify-center">
                <span className="text-gold text-6xl font-black">福</span>
            </div>
            <p className="text-white text-xl font-bold animate-pulse">Đang mở Lì Xì...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
