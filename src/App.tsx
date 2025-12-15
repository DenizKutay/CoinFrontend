import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CoinPage from "./pages/CoinPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/coin/:symbol" element={<CoinPage />} />
    </Routes>
  );
}

export default App;
