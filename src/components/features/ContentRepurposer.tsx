import React, { useState } from 'react';
import { Repeat, Loader2, Copy, Download } from 'lucide-react';
import { generateContent } from '../../utils/openai';

export function ContentRepurposer() {
  const [originalContent, setOriginalContent] = useState('');
  const [platforms, setPlatforms] = useState<string[]>(['twitter']);
  const [repurposedContent, setRepurposedContent] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const platformOptions = [
    { id: 'twitter', name: 'Twitter/X', description: 'Thread format, 280 chars per tweet' },
    { id: 'linkedin', name: 'LinkedIn', description: 'Professional posts with insights' },
    { id: 'instagram', name: 'Instagram', description: 'Visual captions with hashtags' },
    { id: 'facebook', name: 'Facebook', description: 'Engaging community posts' },
    { id: 'tiktok', name: 'TikTok', description: 'Short-form video descriptions' },
    { id: 'youtube', name: 'YouTube', description: 'Video descriptions and titles' }
  ];

  const handlePlatformToggle = (platformId: string) => {
    setPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    );
  };

  const handleGenerate = async () => {
    if (!originalContent.trim() || platforms.length === 0) return;
    
    setIsGenerating(true);
    setRepurposedContent({});
    
    try {
      const results: Record<string, string> = {};
      
      for (const platform of platforms) {
        const platformInfo = platformOptions.find(p => p.id === platform);
        const prompt = `Repurpose the following content for ${platformInfo?.name}:

Original content:
"${originalContent}"

Create content optimized for ${platformInfo?.name} that:
- ${platformInfo?.description}
- Maintains the key message and value
- Uses platform-appropriate tone and format
- Includes relevant hashtags where appropriate
- Engages the target audience effectively

Format the output clearly and make it ready to post.`;

        const result = await generateContent(prompt);
        results[platform] = result;
        setRepurposedContent(prev => ({ ...prev, [platform]: result }));
      }
    } catch (error) {
      console.error('Error repurposing content:', error);
    }
    setIsGenerating(false);
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const handleDownloadAll = () => {
    const allContent = Object.entries(repurposedContent)
      .map(([platform, content]) => {
        const platformName = platformOptions.find(p => p.id === platform)?.name;
        return `=== ${platformName} ===\n\n${content}\n\n`;
      })
      .join('');
    
    const blob = new Blob([allContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'repurposed-content.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Repeat className="h-4 w-4" />
          Content Repurposer
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Maximize Your Content Reach
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform your long-form content into platform-optimized posts for maximum engagement.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Original Content</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Paste your content *
                </label>
                <textarea
                  value={originalContent}
                  onChange={(e) => setOriginalContent(e.target.value)}
                  placeholder="Paste your blog post, article, video transcript, or any long-form content here..."
                  className="form-textarea min-h-[200px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Platforms
                </label>
                <div className="space-y-3">
                  {platformOptions.map((platform) => (
                    <label
                      key={platform.id}
                      className="flex items-start gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={platforms.includes(platform.id)}
                        onChange={() => handlePlatformToggle(platform.id)}
                        className="mt-1"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{platform.name}</div>
                        <div className="text-sm text-gray-600">{platform.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!originalContent.trim() || platforms.length === 0 || isGenerating}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Repurposing Content...
                  </>
                ) : (
                  <>
                    <Repeat className="h-5 w-5" />
                    Repurpose Content
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Repurposed Content</h2>
              {Object.keys(repurposedContent).length > 0 && (
                <button
                  onClick={handleDownloadAll}
                  className="btn-outline text-sm px-4 py-2 flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download All
                </button>
              )}
            </div>
            
            {Object.keys(repurposedContent).length > 0 ? (
              <div className="space-y-6">
                {Object.entries(repurposedContent).map(([platform, content]) => {
                  const platformInfo = platformOptions.find(p => p.id === platform);
                  return (
                    <div key={platform} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-gray-900">{platformInfo?.name}</h3>
                        <button
                          onClick={() => handleCopy(content)}
                          className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                          title="Copy to clipboard"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="bg-gray-50 rounded-md p-3 max-h-64 overflow-y-auto">
                        <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                          {content}
                        </pre>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-md p-8 text-center text-gray-500">
                <Repeat className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Your repurposed content will appear here.</p>
                <p className="text-sm mt-2">Paste your content, select platforms, and click "Repurpose Content".</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}