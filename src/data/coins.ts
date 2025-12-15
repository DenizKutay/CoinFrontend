export interface Coin {
  id: string;
  name: string;
  symbol: string;
  current_val: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  sparkline: number[];
  icon: string;
}
