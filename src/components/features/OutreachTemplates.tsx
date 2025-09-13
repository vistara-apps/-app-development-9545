import React, { useState } from 'react';
import { Mail, Loader2, Copy, Download } from 'lucide-react';
import { generateContent } from '../../utils/openai';

export function OutreachTemplates() {
  const [outreachType, setOutreachType] = useState('partnership');
  const [targetAudience, setTargetAudience] = useState('');
  const [businessInfo, setBusinessInfo] = useState('');
  const [goal, setGoal] = useState('');
  const [templates, setTemplates] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const outreachTypes = [
    { id: 'partnership', name: 'Partnership Outreach', description: 'Collaborate with other businesses or creators' },
    { id: 'influencer', name: 'Influencer Outreach', description: 'Connect with influencers for promotions' },
    { id: 'customer', name: 'Customer Outreach', description: 'Reach out to potential customers' },
    { id: 'media', name: 'Media Outreach', description: 'Contact journalists and bloggers' },
    { id: 'investor', name: 'Investor Outreach', description: 'Reach out to potential investors' },
    { id: 'networking', name: 'Networking', description: 'General professional networking' }
  ];

  const handleGenerate = async () => {
    if (!targetAudience.trim() || !businessInfo.trim() || !goal.trim()) return;
    
    setIsGenerating(true);
    try {
      const selectedType = outreachTypes.find(t => t.id === outreachType);
      
      const prompt = `Create personalized outreach email templates for ${selectedType?.name}:

Business/Creator Info: ${businessInfo}
Target Audience: ${targetAudience}
Goal: ${goal}
Outreach Type: ${selectedType?.description}

Create 3 different email templates with:
- Compelling subject lines
- Personalized opening
- Clear value proposition
- Specific call-to-action
- Professional yet approachable tone
- Different approaches (direct, story-based, value-first)

Make each template ready to customize with specific recipient details. Include placeholders like [RECIPIENT_NAME], [COMPANY_NAME] where personalization is needed.

Format each template clearly with subject line and email body.`;

      const result = await generateContent(prompt);
      
      // Split the result into individual templates
      const templateSections = result.split(/Template \d+:|Email \d+:|\d+\./).filter(t => t.trim().length > 0);
      setTemplates(templateSections.length > 1 ? templateSections : [result]);
    } catch (error) {
      console.error('Error generating templates:', error);
      setTemplates(['Sorry, there was an error generating your templates. Please try again.']);
    }
    setIsGenerating(false);
  };

  const handleCopy = (template: string) => {
    navigator.clipboard.writeText(template.trim());
  };

  const handleDownloadAll = () => {
    const allTemplates = templates
      .map((template, index) => `=== Template ${index + 1} ===\n\n${template.trim()}\n\n`)
      .join('');
    
    const blob = new Blob([allTemplates], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `outreach-templates-${outreachType}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Mail className="h-4 w-4" />
          Outreach Templates
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Scale Your Outreach Efforts
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Generate personalized outreach templates that get responses and build meaningful connections.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Outreach Details</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Outreach Type
                </label>
                <select
                  value={outreachType}
                  onChange={(e) => setOutreachType(e.target.value)}
                  className="form-input"
                >
                  {outreachTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  {outreachTypes.find(t => t.id === outreachType)?.description}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Business/Creator Info *
                </label>
                <textarea
                  value={businessInfo}
                  onChange={(e) => setBusinessInfo(e.target.value)}
                  placeholder="e.g., I'm a fitness coach helping busy professionals get in shape with 15-minute workouts..."
                  className="form-textarea min-h-[100px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience *
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="e.g., SaaS founders, fitness influencers, tech bloggers..."
                  className="form-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Outreach Goal *
                </label>
                <textarea
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., Partner on a joint webinar, Get featured in their newsletter, Collaborate on content..."
                  className="form-textarea min-h-[80px]"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={!targetAudience.trim() || !businessInfo.trim() || !goal.trim() || isGenerating}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Generating Templates...
                  </>
                ) : (
                  <>
                    <Mail className="h-5 w-5" />
                    Generate Templates
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Generated Templates</h2>
              {templates.length > 0 && (
                <button
                  onClick={handleDownloadAll}
                  className="btn-outline text-sm px-4 py-2 flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download All
                </button>
              )}
            </div>
            
            {templates.length > 0 ? (
              <div className="space-y-6">
                {templates.map((template, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-gray-900">Template {index + 1}</h3>
                      <button
                        onClick={() => handleCopy(template)}
                        className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                        title="Copy to clipboard"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="bg-gray-50 rounded-md p-4 max-h-80 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                        {template.trim()}
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-md p-8 text-center text-gray-500">
                <Mail className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Your outreach templates will appear here.</p>
                <p className="text-sm mt-2">Fill in your details and click "Generate Templates" to get started.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}