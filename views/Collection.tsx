
import React from 'react';
import { NFT_DATA } from '../constants';
import { Card, CardContent } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Trophy, Coins, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

interface CollectionProps {
  ownedIds: string[];
  totalValue: number;
}

const Collection: React.FC<CollectionProps> = ({ ownedIds, totalValue }) => {
  const progress = (ownedIds.length / NFT_DATA.length) * 100;

  return (
    <div className="container mx-auto px-6 py-12 md:px-20 min-h-screen">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
        <div className="space-y-2">
          <Badge variant="gold" className="uppercase tracking-widest px-3 py-1">Collector Album</Badge>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">My Collection</h1>
          <p className="text-muted-foreground text-lg max-w-xl">Khám phá kho báu linh vật của bạn. Sưu tập đủ bộ để mở khóa phần thưởng đặc biệt!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Trophy className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase">NFT Sở Hữu</p>
              <h4 className="text-3xl font-black">{ownedIds.length} <span className="text-base font-normal text-muted-foreground">/ {NFT_DATA.length}</span></h4>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="p-3 bg-gold/10 rounded-xl text-orange-500">
              <Coins className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase">Giá Trị Ước Tính</p>
              <h4 className="text-3xl font-black">${totalValue.toLocaleString()}</h4>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium text-muted-foreground uppercase">Tiến Độ</p>
              <span className="font-bold text-primary">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
        {NFT_DATA.map((nft) => {
          const isOwned = ownedIds.includes(nft.id);
          return (
            <Card key={nft.id} className={cn(
              "overflow-hidden transition-all duration-300",
              isOwned ? "hover:-translate-y-2 hover:shadow-xl border-primary/20" : "opacity-40 grayscale"
            )}>
              <div className={cn("aspect-[4/5] relative flex items-center justify-center p-4", isOwned ? "bg-primary/5" : "bg-muted")}>
                {isOwned ? (
                  <img src={nft.image} alt={nft.name} className="w-full h-full object-contain drop-shadow-lg" />
                ) : (
                  <Lock className="h-12 w-12 text-muted-foreground/30" />
                )}
                {isOwned && (
                  <Badge variant="outline" className="absolute top-2 right-2 bg-background/80 backdrop-blur shadow-sm">
                    ${nft.value}
                  </Badge>
                )}
              </div>
              <CardContent className="p-4 bg-white">
                <Badge variant={isOwned ? "gold" : "outline"} className="mb-2 text-[10px] uppercase tracking-tighter">
                  {nft.rarity}
                </Badge>
                <h3 className="font-bold text-lg truncate leading-none mb-1">{isOwned ? nft.name : "???"}</h3>
                <p className="text-xs text-muted-foreground">{isOwned ? nft.subTitle : "Vật phẩm bị khóa"}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Collection;
