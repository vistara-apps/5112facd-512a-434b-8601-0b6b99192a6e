import { MatchList } from '../components/MatchList';
import { Header } from '../components/Header';
import { Navigation } from '../components/Navigation';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 py-6 pb-20">
        <MatchList />
      </main>
      <Navigation />
    </div>
  );
}
