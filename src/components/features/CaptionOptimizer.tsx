import React, { useState } from 'react';
import { MessageSquare, Loader2, Copy, RefreshCw } from 'lucide-react';
import { generateContent } from '../../utils/openai';

export function CaptionOptimizer() {
  const [originalCaption, setOriginalCaption] = useState('');
  const [platform, setPlatform] = useState('instagram');
  const [goal, setGoal] = useState('engagement');
  const [optimizedCaptions, setOptimizedCaptions] = useState<string[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const platforms = [
    { id: 'instagram', name: 'Instagram', maxLength: 2200 },
    { id: 'twitter', name: 'Twitter/X', maxLength: 280 },
    { id: 'linkedin', name: 'LinkedIn', maxLength: 3000 },
    { id: 'facebook', name: 'Facebook', maxLength: 8000 },
    { id: 'tiktok', name: 'TikTok', maxLength: 2200 }
  ];

  const goals = [
    { id: 'engagement', name: 'Increase Engagement', description: 'More likes, comments, shares' },
    { id: 'clicks', name: 'Drive Clicks', description: 'Higher click-through rates' },
    { id: 'awareness', name: 'Brand Awareness', description: 'Increase brand visibility' },
    { id: 'conversion', name: 'Drive Conversions', description: 'Sales and sign-ups' }
  ];

  const handleOptimize = async () => {
    if (!originalCaption.trim()) return;
    
    setIsOptimizing(true);
    try {
      const selectedPlatform = platforms.find(p => p.id === platform);
      const selectedGoal = goals.find(g => g.id === goal);
      
      const prompt = `Optimize this social media caption for ${selectedPlatform?.name} to ${selectedGoal?.description}:

Original caption: "${originalCaption}"

Requirements:
- Platform: ${selectedPlatform?.name} (max ${selectedPlatform?.maxLength} characters)
- Goal: ${selectedGoal?.name} - ${selectedGoal?.description}
- Include relevant hashtags appropriate for the platform
- Add compelling calls-to-action
- Improve engagement potential
- Maintain the original message and brand voice

Create 3 different optimized versions, each with a slightly different approach but all focused on the goal. Format each version clearly and include character count.`;

      const result = await generateContent(prompt);
      
      // Split the result into individual caption versions
      const versions = result.split(/Version \d+:|Option \d+:|\d+\./).filter(v => v.trim().length > 0);
      setOptimizedCaptions(versions.length > 1 ? versions : [result]);
    } catch (error) {
      console.error('Error optimizing caption:', error);
      setOptimizedCaptions(['Sorry, there was an error optimizing your caption. Please try again.']);
    }
    setIsOptimizing(false);
  };

  const handleCopy = (caption: string) => {
    navigator.clipboard.writeText(caption.trim());
  };

  const handleRegenerate = () => {
    if (optimizedCaptions.length > 0) {
      handleOptimize();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <MessageSquare className="h-4 w-4" />
          Caption Optimizer
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Boost Your Social Media Engagement
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform your captions into engagement magnets with AI-powered optimization.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Caption Details</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Original Caption *
              </label>
              <textarea
                value={originalCaption}
                onChange={(e) => setOriginalCaption(e.target.value)}
                placeholder="Paste your current caption here or write a draft..."
                className="form-textarea min-h-[120px]"
              />
              <div className="text-sm text-gray-500 mt-1">
                {originalCaption.length} characters
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="form-input"
              >
                {platforms.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (max {p.maxLength} chars)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Optimization Goal
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="form-input"
              >
                {goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} - {g.description}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleOptimize}
              disabled={!originalCaption.trim() || isOptimizing}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {isOptimizing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Optimizing Caption...
                </>
              ) : (
                <>
                  <MessageSquare className="h-5 w-5" />
                  Optimize Caption
                </>
              )}
            </button>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Optimized Captions</h2>
            {optimizedCaptions.length > 0 && (
              <button
                onClick={handleRegenerate}
                className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                title="Generate new versions"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            )}
          </div>
          
          {optimizedCaptions.length > 0 ? (
            <div className="space-y-4">
              {optimizedCaptions.map((caption, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">
                      Version {index + 1}
                    </span>
                    <button
                      onClick={() => handleCopy(caption)}
                      className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                      title="Copy to clipboard"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-md p-3">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                      {caption.trim()}
                    </pre>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    ~{caption.trim().length} characters
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-md p-8 text-center text-gray-500">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Your optimized captions will appear here.</p>
              <p className="text-sm mt-2">Enter your caption, select platform and goal, then click "Optimize Caption".</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}