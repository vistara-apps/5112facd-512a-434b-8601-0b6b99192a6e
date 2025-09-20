import { KeyStat } from '../lib/types';

interface StatHighlightProps {
  stat: KeyStat;
}

export function StatHighlight({ stat }: StatHighlightProps) {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-red-500';
      default:
        return 'text-text-secondary';
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'positive':
        return '↗';
      case 'negative':
        return '↘';
      default:
        return '→';
    }
  };

  return (
    <div className="stat-highlight">
      <div className="flex justify-between items-start mb-2">
        <span className="text-body text-text-primary font-medium">
          {stat.label}
        </span>
        <span className={`text-caption ${getImpactColor(stat.impact)}`}>
          {getImpactIcon(stat.impact)}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-caption text-text-secondary mb-1">Home</div>
          <div className="text-body text-text-primary font-medium">
            {stat.homeValue}
          </div>
        </div>
        <div>
          <div className="text-caption text-text-secondary mb-1">Away</div>
          <div className="text-body text-text-primary font-medium">
            {stat.awayValue}
          </div>
        </div>
      </div>
    </div>
  );
}
