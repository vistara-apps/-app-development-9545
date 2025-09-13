import React, { useState } from 'react';
import { FileText, Loader2, Download, Copy } from 'lucide-react';
import { generateContent } from '../../utils/openai';

export function ContentOutlineGenerator() {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('blog-post');
  const [audience, setAudience] = useState('');
  const [outline, setOutline] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    try {
      const prompt = `Create a detailed content outline for a ${contentType} about "${topic}" targeting ${audience || 'general audience'}. 

Structure the outline with:
- Compelling title options (3-5)
- Introduction hook
- Main sections/chapters with subsections
- Key points to cover in each section
- Conclusion/call-to-action suggestions
- SEO considerations

Make it comprehensive and actionable.`;

      const result = await generateContent(prompt);
      setOutline(result);
    } catch (error) {
      console.error('Error generating outline:', error);
      setOutline('Sorry, there was an error generating your outline. Please try again.');
    }
    setIsGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outline);
  };

  const handleDownload = () => {
    const blob = new Blob([outline], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `content-outline-${topic.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <FileText className="h-4 w-4" />
          Content Outline Generator
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Transform Ideas into Structured Outlines
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Input your topic and let AI create a comprehensive, organized outline for your content.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Content Details</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Topic or Idea *
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The Future of Remote Work, Sustainable Living Tips..."
                className="form-input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content Type
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="form-input"
              >
                <option value="blog-post">Blog Post</option>
                <option value="video-script">Video Script</option>
                <option value="presentation">Presentation</option>
                <option value="podcast">Podcast Episode</option>
                <option value="course">Online Course</option>
                <option value="ebook">eBook</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Audience
              </label>
              <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="e.g., Small business owners, Marketing professionals..."
                className="form-input"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Generating Outline...
                </>
              ) : (
                <>
                  <FileText className="h-5 w-5" />
                  Generate Outline
                </>
              )}
            </button>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Generated Outline</h2>
            {outline && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="Copy to clipboard"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="Download as text file"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
          
          {outline ? (
            <div className="bg-gray-50 rounded-md p-4 max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                {outline}
              </pre>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-md p-8 text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Your generated outline will appear here.</p>
              <p className="text-sm mt-2">Fill in the topic details and click "Generate Outline" to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}