interface MiniChartProps {
  data: number[];
  isPositive: boolean;
}

export const MiniChart = ({ data, isPositive }: MiniChartProps) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  const gradientId = `gradient-${isPositive ? "up" : "down"}-${Math.random()}`;
  const strokeColor = isPositive ? "hsl(142, 76%, 46%)" : "hsl(0, 72%, 51%)";
  const fillColor = isPositive
    ? "hsl(142, 76%, 46%)"
    : "hsl(0, 72%, 51%)";

  return (
    <svg
      viewBox="0 0 100 40"
      className="w-full h-10"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,100 ${points} 100,100`}
        fill={`url(#${gradientId})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};