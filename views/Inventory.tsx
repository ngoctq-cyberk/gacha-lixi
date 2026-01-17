
import React from 'react';
import { NFT_DATA } from '../constants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Database, TrendingUp, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const Inventory: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12 md:px-20 min-h-screen">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 mb-16">
        <div className="max-w-2xl space-y-4">
          <Badge variant="outline" className="px-3 py-1 font-bold border-primary text-primary">Live Stock Data</Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">
            Market <span className="text-primary">Status</span>
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Dữ liệu thời gian thực về số lượng phong bao còn lại trong kho. Mỗi linh vật đều có giới hạn hữu hạn trên blockchain.
          </p>
        </div>
        
        <Card className="bg-primary text-primary-foreground p-8 rounded-3xl min-w-[300px] text-center shadow-2xl shadow-primary/20">
           <Database className="h-8 w-8 mx-auto mb-4 opacity-50" />
           <p className="text-sm font-bold uppercase tracking-widest mb-1">Tổng Cung 2024</p>
           <h2 className="text-6xl font-black tracking-tighter">5,000</h2>
           <p className="text-xs mt-2 opacity-70">Sổ cái NFT On-chain</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {NFT_DATA.map((nft) => {
          const remainingPercent = (nft.remaining / nft.total) * 100;
          const isLow = nft.remaining < 50;

          return (
            <Card key={nft.id} className="group overflow-hidden hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl">
              <div className="relative aspect-video bg-muted flex items-center justify-center p-8">
                <Badge variant="gold" className="absolute top-4 right-4 z-10">
                  {nft.rarity}
                </Badge>
                <img src={nft.image} alt={nft.name} className="h-full w-full object-contain transition-transform group-hover:scale-110 duration-500" />
              </div>
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-2xl font-black tracking-tight">{nft.name}</h3>
                  <p className="text-sm text-muted-foreground">{nft.subTitle}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-black uppercase">
                    <span className="text-muted-foreground">Khả dụng</span>
                    <span className={isLow ? 'text-primary' : 'text-foreground'}>{nft.remaining} / {nft.total}</span>
                  </div>
                  <Progress value={remainingPercent} className={cn("h-2", isLow && "[&>div]:bg-red-500")} />
                </div>

                {isLow && (
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-red-500 bg-red-50 p-2 rounded-lg border border-red-100 animate-pulse">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Cơ hội cuối cùng để sở hữu!
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Inventory;
