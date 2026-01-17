
export enum Rarity {
  EXOTIC = 'Exotic',
  LEGENDARY = 'Legendary',
  RARE = 'Rare',
  UNCOMMON = 'Uncommon',
  COMMON = 'Common'
}

export interface NFT {
  id: string;
  name: string;
  rarity: Rarity;
  subTitle: string;
  image: string;
  value: number;
  total: number;
  remaining: number;
}

export type ViewType = 'GACHA' | 'COLLECTION' | 'INVENTORY' | 'ODDS';

export interface UserState {
  tickets: number;
  ownedNFTIds: string[];
  totalValue: number;
}
