type ProgressCircleProps = {
  percent: number;
  size?: number;
  outStandingDept?: boolean;
};

export function ProgressCircle({
  percent,
  size = 56,
  outStandingDept = false,
}: ProgressCircleProps) {
  const radius = 16;
  const viewBoxSize = 40.29;
  const center = viewBoxSize / 2;

  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  const getProgressColor = () => {
    if (outStandingDept) return "#C5171E";
    if (percent === 100) return "#10B981";
    return "#3B82F6";
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="transparent"
        strokeWidth="4"
        stroke="currentColor"
        className="text-gray-300"
      />
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="transparent"
        strokeWidth="4"
        strokeLinecap="round"
        stroke={getProgressColor()}
        className="transition-all duration-500 ease-in-out"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${center} ${center})`}
      />
      <text
        x={center}
        y={center + 2}
        textAnchor="middle"
        className="text-slate-800 text-[9.02px] font-medium"
      >
        {percent}%
      </text>
    </svg>
  );
}
