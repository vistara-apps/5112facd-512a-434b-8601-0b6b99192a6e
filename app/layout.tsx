import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'ProbBet AI - Football Predictions with Probabilities & Value Bets',
  description: 'AI-powered football match predictions with win/draw/loss probabilities and value bet identification for smart betting decisions.',
  keywords: 'football, betting, predictions, AI, probabilities, value bets',
  openGraph: {
    title: 'ProbBet AI',
    description: 'Football Predictions with Probabilities & Value Bets',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-900 text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
