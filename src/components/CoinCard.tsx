import type { Coin } from "../data/coins";
import { TrendingUp, TrendingDown } from "lucide-react";
import { MiniChart } from "./MiniChart";

interface CoinCardProps {
  coin: Coin;
  index: number;
}



const formatNumber = (num: number): string => {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  return `$${num.toLocaleString()}`;
};

const formatPrice = (price: number): string => {
  if (price >= 1000) return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
};

export const CoinCard = ({ coin, index }: CoinCardProps) => {
  const isPositive = coin.change24h >= 0;

  return (
    <div
      className="coin-card cursor-pointer group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl font-bold text-primary border border-border">
            {coin.icon}
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground text-lg">
              {coin.name}
            </h3>
            <span className="text-muted-foreground text-sm">{coin.symbol}</span>
          </div>
        </div>
        <div
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium ${
            isPositive
              ? "bg-success/10 text-success"
              : "bg-destructive/10 text-destructive"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          {isPositive ? "+" : ""}
          {coin.change24h.toFixed(2)}%
        </div>
      </div>

      <div className="mb-4">
        <MiniChart data={coin.sparkline} isPositive={isPositive} />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-muted-foreground text-sm">Price</span>
          <span className="font-display font-bold text-xl text-foreground">
            {formatPrice(coin.current_val)}
          </span>
        </div>

        <div className="h-px bg-border/50" />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-muted-foreground text-xs mb-1">Market Cap</p>
            <p className="font-medium text-foreground text-sm">
              {formatNumber(coin.marketCap)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs mb-1">Volume (24h)</p>
            <p className="font-medium text-foreground text-sm">
              {formatNumber(coin.volume24h)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/30">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground text-xs">Circulating Supply</span>
          <span className="text-foreground text-sm font-medium">
            {(coin.circulatingSupply / 1e6).toFixed(2)}M {coin.symbol}
          </span>
        </div>
      </div>
    </div>
  );
};
