interface ProbabilityBarProps {
  homeProb: number;
  drawProb: number;
  awayProb: number;
}

export function ProbabilityBar({ homeProb, drawProb, awayProb }: ProbabilityBarProps) {
  const homeWidth = homeProb * 100;
  const drawWidth = drawProb * 100;
  const awayWidth = awayProb * 100;

  return (
    <div className="probability-bar bg-gray-700">
      <div className="flex h-full">
        <div
          className="bg-success transition-all duration-300"
          style={{ width: `${homeWidth}%` }}
        />
        <div
          className="bg-warning transition-all duration-300"
          style={{ width: `${drawWidth}%` }}
        />
        <div
          className="bg-red-500 transition-all duration-300"
          style={{ width: `${awayWidth}%` }}
        />
      </div>
    </div>
  );
}
