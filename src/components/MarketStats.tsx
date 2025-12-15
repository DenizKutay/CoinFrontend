import { Activity, DollarSign, BarChart3, Coins } from "lucide-react";

const stats = [
  {
    label: "Total Market Cap",
    value: "$2.85T",
    change: "+2.4%",
    icon: DollarSign,
  },
  {
    label: "24h Volume",
    value: "$142.8B",
    change: "+8.2%",
    icon: BarChart3,
  },
  {
    label: "BTC Dominance",
    value: "52.4%",
    change: "-0.3%",
    icon: Coins,
  },
  {
    label: "Active Coins",
    value: "12,847",
    change: "+24",
    icon: Activity,
  },
];

export const MarketStats = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const isPositive = stat.change.startsWith("+");

        return (
          <div
            key={stat.label}
            className="border-2 border-border rounded-xl p-4 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground text-xs">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-lg text-foreground">
                {stat.value}
              </span>
              <span
                className={`text-xs font-medium ${
                  isPositive ? "text-success" : "text-destructive"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};