import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { SocialProof } from './components/SocialProof';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream text-noir antialiased">
      <Hero />
      <Problem />
      <Solution />
      <SocialProof />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;