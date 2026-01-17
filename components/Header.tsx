
import React from 'react';
import { ViewType } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sparkles, Ticket, Wallet } from 'lucide-react';

interface HeaderProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  tickets: number;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, tickets }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-6 md:px-20 mx-auto">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('GACHA')}>
          <div className="bg-primary p-1.5 rounded-lg transition-transform group-hover:rotate-12">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">Tet Gacha</span>
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <button 
            className={`transition-colors hover:text-primary ${currentView === 'GACHA' ? 'text-primary' : 'text-muted-foreground'}`}
            onClick={() => setView('GACHA')}
          >
            Săn Lộc
          </button>
          <button 
            className={`transition-colors hover:text-primary ${currentView === 'COLLECTION' ? 'text-primary' : 'text-muted-foreground'}`}
            onClick={() => setView('COLLECTION')}
          >
            Sưu Tập
          </button>
          <button 
            className={`transition-colors hover:text-primary ${currentView === 'INVENTORY' ? 'text-primary' : 'text-muted-foreground'}`}
            onClick={() => setView('INVENTORY')}
          >
            Kho NFT
          </button>
          <button 
            className={`transition-colors hover:text-primary ${currentView === 'ODDS' ? 'text-primary' : 'text-muted-foreground'}`}
            onClick={() => setView('ODDS')}
          >
            Tỷ Lệ
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="hidden sm:flex items-center gap-1.5 py-1 px-3">
            <Ticket className="h-3.5 w-3.5" />
            <span>{tickets} lượt</span>
          </Badge>
          <Button variant="default" className="rounded-full shadow-lg hover:shadow-primary/20">
            <Wallet className="mr-2 h-4 w-4" />
            Kết nối Ví
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
