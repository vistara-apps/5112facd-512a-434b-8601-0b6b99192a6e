# ProbBet AI - Football Predictions Base Mini App

A Base Mini App providing AI-powered football match outcome probabilities and value bet identification for smart betting decisions.

## Features

- **Outcome Probability**: Win/Draw/Loss probabilities for upcoming matches
- **Key Performance Indicators**: Crucial stats influencing predictions
- **Value Bet Identification**: Spots favorable betting opportunities
- **Betting Strategy Explorer**: Basic insights for strategic betting

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via MiniKit & OnchainKit)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **AI**: OpenAI API for predictions

## Getting Started

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys for MiniKit, OnchainKit, and OpenAI.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in Base App or browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout with providers
│   ├── page.tsx        # Main page
│   ├── providers.tsx   # MiniKit & OnchainKit providers
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── MatchCard.tsx   # Match display component
│   ├── MatchDetails.tsx # Detailed match analysis
│   ├── ProbabilityBar.tsx # Visual probability display
│   └── ...
├── lib/               # Utilities and types
│   ├── types.ts       # TypeScript interfaces
│   ├── utils.ts       # Helper functions
│   └── mockData.ts    # Sample data
└── public/            # Static assets
```

## Key Components

### MatchCard
Displays match information with probability indicators and value bet badges.

### ProbabilityBar
Visual representation of win/draw/loss probabilities using color-coded bars.

### StatHighlight
Shows key performance indicators that influence predictions.

### MatchDetails
Comprehensive match analysis with AI insights and purchase options.

## Business Model

- **Micro-transactions**: $0.50 per match prediction
- **Premium tier**: $5/month for unlimited access
- **Value proposition**: Data-driven betting insights with AI analysis

## API Integration

The app is designed to integrate with:
- Football data APIs (Football-Data.org, API-Football)
- OpenAI API for AI-powered predictions
- Base blockchain for payments

## Development

### Mock Data
Currently uses mock data for development. Replace with real API calls in production.

### Styling
Uses a dark theme with custom color tokens matching the design specification.

### Mobile-First
Optimized for mobile viewing within Base App.

## Deployment

Deploy to Vercel or similar platform with proper environment variables configured.

## License

MIT License - see LICENSE file for details.
