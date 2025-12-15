import { useEffect, useState } from "react";
import { CoinService } from "../services/coinService";

function CoinPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    CoinService.getHistory("BTCUSDT")
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <pre>{JSON.stringify(data.slice(0, 5), null, 2)}</pre>
  );
}

export default CoinPage;
