import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { MarketStats } from "../components/MarketStats";
import { CoinTable } from "../components/CoinTable";
import { Input } from "../components/ui/input";
import { Search } from "lucide-react";
import { CoinService } from "@/services/coinService";
import type { Coin } from "@/data/coins";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [coins, setCoins] = useState<Coin[]>([]);
  
    useEffect(() => {
      CoinService.getCoins()
        .then(setCoins)
        .catch(console.error);
    }, []);
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );
  console.log(filteredCoins);

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4 animate-fade-in">
              Track the{" "}
              <span className="text-gradient">Crypto Market</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "100ms" }}>
              Real-time prices, charts, and market data for the top cryptocurrencies.
              Stay informed and make smarter trading decisions.
            </p>
          </section>

          {/* Market Stats */}
          <section className="mb-10">
            <MarketStats />
          </section>

          {/* Coins Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-xl text-foreground">
                Top Cryptocurrencies
              </h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search coins..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-card/50 border-border/50"
                />
              </div>
            </div>

            <CoinTable coins={filteredCoins} />
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/50 mt-16">
          <div className="container mx-auto px-4 py-6">
            <p className="text-center text-muted-foreground text-sm">
              © 2024 CryptoView. Market data is simulated for demonstration purposes.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
