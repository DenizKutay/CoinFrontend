import type { Coin } from "@/data/coins";

export class CoinService {
  private static BASE_URL = "http://127.0.0.1:8000/api";

  static async getHistory(symbol: string) {
    const res = await fetch(
      `${this.BASE_URL}/coins/${symbol}/history/`
    );

    if (!res.ok) {
      throw new Error("API error");
    }

    return res.json();
  }

  static async getCoins(): Promise<Coin[]> {
    const res = await fetch(`${this.BASE_URL}/coins/`);
    if (!res.ok) throw new Error("API error");
    return res.json();
  }
}
