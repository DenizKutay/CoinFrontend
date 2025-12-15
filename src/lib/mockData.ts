export const generateMockData = (days: number) => {
  const data = [];
  const now = new Date();
  const intervals = (days * 24 * 60) / 5; // 5-minute intervals
  let price = 92349.36;
  
  for (let i = intervals; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 5 * 60 * 1000);
    // Random walk with slight upward bias
    const change = (Math.random() - 0.48) * 500;
    price = Math.max(80000, Math.min(100000, price + change));
    
    data.push({
      timestamp: timestamp.toISOString(),
      price: Math.round(price * 100) / 100,
    });
  }
  
  return data;
};

export const getDataForPeriod = (period: '1W' | '1M' | '3M') => {
  const days = period === '1W' ? 7 : period === '1M' ? 30 : 90;
  const data = generateMockData(days);
  
  // Reduce data points for better performance
  const step = period === '1W' ? 12 : period === '1M' ? 48 : 144; // Every hour, 4 hours, or 12 hours
  return data.filter((_, i) => i % step === 0);
};