export function formatProbability(probability: number): string {
  return `${Math.round(probability * 100)}%`;
}

export function formatDateTime(dateTime: string): string {
  const date = new Date(dateTime);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getValueBetColor(isValueBet: boolean): string {
  return isValueBet ? 'bg-success' : 'bg-gray-600';
}

export function getProbabilityColor(probability: number): string {
  if (probability > 0.6) return 'bg-success';
  if (probability > 0.4) return 'bg-warning';
  return 'bg-red-500';
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function generateTeamLogo(teamName: string): string {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${teamName}&backgroundColor=1e293b&textColor=ffffff`;
}
