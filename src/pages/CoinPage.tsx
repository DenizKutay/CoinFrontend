import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { format, subWeeks, subMonths } from "date-fns";
import { CoinService } from "@/services/coinService";

type Period = "1W" | "1M" | "3M";

interface PricePoint {
  price: number;
  timestamp: string;
}

const CoinPage = () => {
  const [data, setData] = useState<PricePoint[]>([]);
  const [period, setPeriod] = useState<Period>("1W");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CoinService.getHistory("BTCUSDT")
      .then((res) => {
        setData(res ?? []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // 🔥 PERIOD FILTER (BACKEND DATA ÜZERİNDE)
  const filteredData = useMemo(() => {
    if (!data.length) return [];

    const now = new Date();
    let fromDate: Date;

    if (period === "1W") fromDate = subWeeks(now, 1);
    else if (period === "1M") fromDate = subMonths(now, 1);
    else fromDate = subMonths(now, 3);

    return data.filter(
      (d) => new Date(d.timestamp) >= fromDate
    );
  }, [data, period]);

  // 🔥 SAFE HESAPLAMALAR
  const currentPrice =
    filteredData.at(-1)?.price ?? 0;

  const startPrice =
    filteredData[0]?.price ?? 0;

  const priceChange = currentPrice - startPrice;
  const percentChange =
    startPrice > 0
      ? ((priceChange / startPrice) * 100).toFixed(2)
      : "0.00";

  const isPositive = priceChange >= 0;

  const formatXAxis = (timestamp: string) => {
    const date = new Date(timestamp);
    if (period === "1W") return format(date, "EEE");
    return format(date, "MMM d");
  };

  const formatTooltipDate = (timestamp: string) =>
    format(new Date(timestamp), "MMM d, yyyy HH:mm");

  if (loading) {
    return <div className="p-10 text-muted-foreground">Loading...</div>;
  }

  if (!filteredData.length) {
    return <div className="p-10 text-muted-foreground">No data</div>;
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-10">
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold">BTCUSDT</h1>

          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-bold">
              ${currentPrice.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </span>
            <span
              className={`text-lg ${
                isPositive ? "text-success" : "text-destructive"
              }`}
            >
              {isPositive ? "+" : ""}
              {percentChange}%
            </span>
          </div>
        </div>

        {/* PERIOD BUTTONS */}
        <div className="flex gap-2 mb-6">
          {(["1W", "1M", "3M"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg text-sm ${
                period === p
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* CHART */}
        <div className="bg-card rounded-2xl p-6 border">
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={filteredData}>
              <XAxis
                dataKey="timestamp"
                tickFormatter={formatXAxis}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={["dataMin", "dataMax"]}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload;
                  return (
                    <div className="bg-popover border rounded-lg px-4 py-3">
                      <p className="text-xs text-muted-foreground">
                        {formatTooltipDate(p.timestamp)}
                      </p>
                      <p className="font-semibold">
                        ${p.price.toLocaleString()}
                      </p>
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="hsl(32, 95%, 50%)"
                fillOpacity={0.2}
                fill="hsl(32, 95%, 50%)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CoinPage;
