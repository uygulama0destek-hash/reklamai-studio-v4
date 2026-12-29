import { useCallback, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { Studio } from '@/components/Studio';
import { Pricing } from '@/components/Pricing';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { ApiSettingsModal } from '@/components/ApiSettingsModal';
import { hasApiKey } from '@/lib/gemini';
import { hasFalKey } from '@/lib/falai';
import { hasHfKey } from '@/lib/huggingface';

export default function App() {
  const [credits, setCredits] = useState(3);
  const [apiSettingsOpen, setApiSettingsOpen] = useState(false);
  const [apiKeyVersion, setApiKeyVersion] = useState(0);

  const addFreeCredits = () => setCredits((c) => Math.min(99, c + 3));

  const handleApiKeySaved = useCallback(() => {
    setApiKeyVersion((v) => v + 1);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        credits={credits}
        onBuyCredits={addFreeCredits}
        onOpenApiSettings={() => setApiSettingsOpen(true)}
        hasKey={hasApiKey() || hasFalKey() || hasHfKey()}
      />
      <main>
        <Hero />
        <HowItWorks />
        <Studio credits={credits} onCredits={setCredits} apiKeyVersion={apiKeyVersion} />
        <Pricing onChooseFree={addFreeCredits} />
        <CTA />
      </main>
      <Footer />
      <ApiSettingsModal
        open={apiSettingsOpen}
        onClose={() => setApiSettingsOpen(false)}
        onSaved={handleApiKeySaved}
      />
    </div>
  );
}
