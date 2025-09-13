import React, { useState } from 'react'
import { Target, Loader2, Copy, TrendingUp } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import FormInput from '../components/ui/FormInput'
import openaiService from '../services/openai'

const CaptionOptimizer = () => {
  const [caption, setCaption] = useState('')
  const [platform, setPlatform] = useState('instagram')
  const [goal, setGoal] = useState('engagement')
  const [optimizedContent, setOptimizedContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const platforms = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'tiktok', label: 'TikTok' },
  ]

  const goals = [
    { value: 'engagement', label: 'Increase Engagement' },
    { value: 'clicks', label: 'Drive Click-throughs' },
    { value: 'awareness', label: 'Build Awareness' },
    { value: 'conversion', label: 'Drive Conversions' },
    { value: 'community', label: 'Build Community' },
  ]

  const handleOptimize = async () => {
    if (!caption.trim()) {
      setError('Please enter a caption to optimize')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const prompt = `Optimize this ${platform} caption for ${goal}: ${caption}`
      const result = await openaiService.generateContent(prompt, 'optimize')
      setOptimizedContent(result)
    } catch (err) {
      setError('Failed to optimize caption. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(optimizedContent)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto">
          <Target className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Caption Optimizer
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Enhance your social media captions for better engagement, clarity, and conversions.
        </p>
      </div>

      {/* Input Form */}
      <Card variant="elevated" className="p-6 md:p-8">
        <div className="space-y-6">
          <FormInput
            label="Original Caption"
            variant="textarea"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Paste your existing caption or draft here..."
            error={error}
            className="min-h-[150px]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Platform
              </label>
              <div className="grid grid-cols-2 gap-2">
                {platforms.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPlatform(p.value)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                      platform === p.value
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Optimization Goal
              </label>
              <div className="space-y-2">
                {goals.map((g) => (
                  <button
                    key={g.value}
                    onClick={() => setGoal(g.value)}
                    className={`w-full p-3 rounded-lg border text-sm font-medium transition-colors text-left ${
                      goal === g.value
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button 
            onClick={handleOptimize} 
            disabled={loading || !caption.trim()}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Optimizing Caption...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5 mr-2" />
                Optimize Caption
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Optimized Content */}
      {optimizedContent && (
        <Card variant="elevated" className="p-6 md:p-8 animate-fade-in">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Optimization Results
              </h2>
              <Button variant="outline" onClick={handleCopy}>
                <Copy className="w-4 h-4 mr-2" />
                Copy Results
              </Button>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono leading-relaxed">
                {optimizedContent}
              </pre>
            </div>
          </div>
        </Card>
      )}

      {/* Platform Guidelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-green-50 border-green-200">
          <h3 className="font-semibold text-green-900 mb-3">📱 Platform Best Practices</h3>
          <ul className="space-y-2 text-sm text-green-800">
            <li>• <strong>Instagram:</strong> Use 3-5 hashtags, ask questions</li>
            <li>• <strong>Twitter:</strong> Keep under 280 chars, use threads</li>
            <li>• <strong>LinkedIn:</strong> Professional tone, industry insights</li>
            <li>• <strong>TikTok:</strong> Trending sounds, fun language</li>
          </ul>
        </Card>

        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3">🎯 Engagement Tips</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Start with a hook in the first 5 words</li>
            <li>• Include a clear call-to-action</li>
            <li>• Use emojis strategically for visual appeal</li>
            <li>• Ask questions to encourage comments</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}

export default CaptionOptimizer