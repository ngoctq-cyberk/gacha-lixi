
import { Rarity, NFT } from './types';

export const NFT_DATA: NFT[] = [
  {
    id: 'thien-phuc-01',
    name: 'Thiên Phúc',
    subTitle: 'Heavenly Blessing',
    rarity: Rarity.EXOTIC,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr1es6Opr43DRTY3VL_jItREdydQe81CLxTz1DfbXkSwVVUuthcN7L6GeQQXrMz73VfgLzWXNE-QcPgg7eeoBdoMmcW9dr9QpuDp7dORV4GqnWwnPck3bIOQuHEcFOBXzuOzcg-kCqLZoS50P2pcX-jZqnihzqCBRDnYN4_mZztrrlf9Y4bAuTMy1Df5N8BoqUlO4kvPEi9KnwViVS-_08GMX3AbENjMjoX8EVCeB5q2D1pGu1K1vuLQ5tGI7PuOeV4tJeX1PnnmBh',
    value: 450,
    total: 370,
    remaining: 2,
  },
  {
    id: 'dai-cat-01',
    name: 'Đại Cát',
    subTitle: 'Great Fortune',
    rarity: Rarity.LEGENDARY,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpZMCf1TUd8t30Ow3lvz5FpX3Fz0eqB8Yqo-XJCeE4KS559nHrGe9CYIxLRB_f_xgrmuZn9VXOXFwyBThROFn6dQkBHj-mLYJzH0qavfhHYy7YPryRmpb13-FPFK5h0qnrJyzK90cMDwVyoMGPwbWO7_iS56TX_Y5rGv39KdVzRYWwC8aNYEjhpB4JjE9ZRNL9lKqh8Q27EDQA7LCgZnbaHzYYU9GmrfAV5bk2HMeii78Y9tAyjSYmXDL9oXXN9jbnQWr6zWdyhsaj',
    value: 200,
    total: 740,
    remaining: 15,
  },
  {
    id: 'phuc-loc-01',
    name: 'Phúc Lộc',
    subTitle: 'Prosperity',
    rarity: Rarity.RARE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7cjkfQ2XrdAKXdxgPQks7HHIvpiLTDUqj3UgPGDKyjyDt_wRXCxq1dLF2MUUhm0319ehdV9kSc-OStETIy1FtpKt4zv95FDLeVU-WJk2JKF6u9UUFS9M7ftmZESp2dlzEhPD8Rn8JoXJqhrIuhkfxwdXtS4rAuYVkQNTS42uhD6OAYhWnPAlY2jT2shyQGFkrepBMT-u1Uf20mOh5ZSdNXLyde7rOTeCNYdcLxX6gkmWipoRpaBQ4c5XXsCg0HC82iJJ-IVtuB3ns',
    value: 120,
    total: 1480,
    remaining: 45,
  },
  {
    id: 'an-khang-01',
    name: 'An Khang',
    subTitle: 'Health & Peace',
    rarity: Rarity.UNCOMMON,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBghBn3HCHxahR1FqsVLKHq2_yEJzzX8lre-Z4il9yxskipmej8uBaRXvu1h3H5osMzSAnfrJioaMjXNlRV6b6OhK9W9hrwDBSEqOvtwNBlrIvN5YaBAV3lJOAcAPX1pzI00kNSY0MVnZpIYf_fqlyXyTLMcbdrg0bUv467hHAm4Wq0F3U_0Lwzj3aGfOIxwXXpNlIWWfIi_w2wb4S79FuspPbThHRyDOu3IgTUGoItkEqVYiR2CPlbRZA7uzBD2VNUCpBLv9aImHbU',
    value: 45,
    total: 2970,
    remaining: 120,
  },
  {
    id: 'binh-an-01',
    name: 'Bình An',
    subTitle: 'Serenity',
    rarity: Rarity.COMMON,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8TsEdGIukzrPxY_NNFpNzrKSZxkTwWD8dmR3R7Ismna2S7We6f7kL6RYQhnZPuBEXTpqCbh5bra4usi8okVBM6V3HM_u7AuhvQLLbaqc2JQq4mpA42AehSCwK1MbpmuSWVbWXtLIvOzdRMJ5yrFsPf2L_8iZ7w3Dm-S3kdbjGcdZrr9osvrfNsjXiHeWYZJzuswACP2e1S8nVHdzDa2olJwSehAIeBpawTy5U7xyYL0EMmdMAHRiWR7PJQ6bFbWO0tD05_8axqMWj',
    value: 15,
    total: 4440,
    remaining: 850,
  }
];

export const PROBABILITIES = {
  [Rarity.EXOTIC]: 0.037,
  [Rarity.LEGENDARY]: 0.074,
  [Rarity.RARE]: 0.148,
  [Rarity.UNCOMMON]: 0.297,
  [Rarity.COMMON]: 0.444,
};

export const ENVELOPES = [
  { id: 'phuc', label: 'PHÚC', symbol: '福', icon: 'celebration' },
  { id: 'loc', label: 'LỘC', symbol: '禄', icon: 'monetization_on' },
  { id: 'tho', label: 'THỌ', symbol: '寿', icon: 'favorite' },
  { id: 'hy', label: 'HỶ', symbol: '囍', icon: 'auto_awesome' },
];
