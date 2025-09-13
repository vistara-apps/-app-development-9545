import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeatureSection } from './components/FeatureSection';
import { ContentOutlineGenerator } from './components/features/ContentOutlineGenerator';
import { ContentRepurposer } from './components/features/ContentRepurposer';
import { CaptionOptimizer } from './components/features/CaptionOptimizer';
import { OutreachTemplates } from './components/features/OutreachTemplates';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';

type ActiveFeature = 'outline' | 'repurpose' | 'optimize' | 'outreach' | null;

function App() {
  const [activeFeature, setActiveFeature] = useState<ActiveFeature>(null);
  const [user, setUser] = useState<{ email: string; subscriptionTier: string } | null>(null);

  const handleFeatureSelect = (feature: ActiveFeature) => {
    setActiveFeature(feature);
  };

  const handleLogin = () => {
    // Simulate login
    setUser({ email: 'demo@contentspark.ai', subscriptionTier: 'Pro' });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveFeature(null);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header user={user} onLogin={handleLogin} onLogout={handleLogout} />
      
      {activeFeature ? (
        <main className="pt-20">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <button
              onClick={() => setActiveFeature(null)}
              className="mb-6 text-primary hover:text-blue-600 font-medium flex items-center gap-2 transition-colors"
            >
              ← Back to Dashboard
            </button>
            
            {activeFeature === 'outline' && <ContentOutlineGenerator />}
            {activeFeature === 'repurpose' && <ContentRepurposer />}
            {activeFeature === 'optimize' && <CaptionOptimizer />}
            {activeFeature === 'outreach' && <OutreachTemplates />}
          </div>
        </main>
      ) : (
        <>
          <Hero onGetStarted={() => handleFeatureSelect('outline')} />
          <FeatureSection onFeatureSelect={handleFeatureSelect} />
          <PricingSection />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;