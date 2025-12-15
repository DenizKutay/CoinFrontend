import type { Coin } from "../data/coins";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CoinTableProps {
  coins: Coin[];
}



const formatNumber = (num: number): string => {
  if (num === undefined) return "-";
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  return `$${num.toLocaleString()}`;
};

const formatPrice = (price: number): string => { if (price >= 1000) return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`; if (price >= 1) return `$${price.toFixed(2)}`; return `$${price.toFixed(4)}`; };
export const CoinTable = ({ coins }: CoinTableProps) => {
  const navigate = useNavigate();
  return (
    <div className="glass-card rounded-xl overflow-hidden border-2 border-border">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50" >
            <th className="text-left text-muted-foreground text-xs font-medium uppercase tracking-wider px-6 py-4">
              #
            </th>
            <th className="text-left text-muted-foreground text-xs font-medium uppercase tracking-wider px-6 py-4">
              Name
            </th>
            <th className="text-right text-muted-foreground text-xs font-medium uppercase tracking-wider px-6 py-4">
              Price
            </th>
            <th className="text-right text-muted-foreground text-xs font-medium uppercase tracking-wider px-6 py-4">
              24h Change
            </th>
            <th className="text-right text-muted-foreground text-xs font-medium uppercase tracking-wider px-6 py-4 hidden md:table-cell">
              24h Volume
            </th>
            <th className="text-right text-muted-foreground text-xs font-medium uppercase tracking-wider px-6 py-4 hidden lg:table-cell">
              Market Cap
            </th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin, index) => {
            const isPositive = coin.change24h >= 0;

            return (
              <tr
                onClick={() => navigate(`/coin/${coin.symbol}`)}
                key={coin.id}
                className="border-b border-border/30 last:border-b-0 hover:bg-secondary/30 transition-colors cursor-pointer group animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-6 py-5 text-muted-foreground text-sm">
                  {index + 1}
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-xl font-bold text-primary border border-border group-hover:border-primary/50 transition-colors">
                      <img
                        src={coin.icon}
                        alt={coin.symbol}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-foreground">
                        {coin.name}
                      </p>
                      <p className="text-muted-foreground text-sm">{coin.symbol}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <span className="font-display font-bold text-foreground">
                    {formatPrice(coin.current_val)}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium ${
                      isPositive
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    {isPositive ? "+" : ""}
                    {coin.change24h}%
                  </div>
                </td>
                <td className="px-6 py-5 text-right hidden md:table-cell">
                  <span className="text-foreground font-medium">
                    {formatNumber(coin.volume24h)}
                  </span>
                </td>
                <td className="px-6 py-5 text-right hidden lg:table-cell">
                  <span className="text-foreground font-medium">
                    {formatNumber(coin.marketCap)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
