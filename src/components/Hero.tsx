import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            AI-Powered Content Creation
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your Ideas Into
            <span className="text-primary block">Engaging Content</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Effortlessly create structured content outlines, repurpose existing content into social media assets, 
            optimize captions, and generate personalized outreach templates.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="btn-primary flex items-center gap-2 text-lg px-8 py-4"
            >
              Start Creating
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="btn-outline text-lg px-8 py-4">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}