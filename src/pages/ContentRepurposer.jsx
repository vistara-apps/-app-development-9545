import React, { useState } from 'react'
import { Repeat, Loader2, Copy, Download } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import FormInput from '../components/ui/FormInput'
import openaiService from '../services/openai'

const ContentRepurposer = () => {
  const [content, setContent] = useState('')
  const [platforms, setPlatforms] = useState(['twitter', 'instagram'])
  const [repurposedContent, setRepurposedContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const platformOptions = [
    { value: 'twitter', label: 'Twitter Thread', icon: '🐦' },
    { value: 'instagram', label: 'Instagram Post', icon: '📸' },
    { value: 'linkedin', label: 'LinkedIn Post', icon: '💼' },
    { value: 'youtube', label: 'YouTube Description', icon: '📺' },
    { value: 'tiktok', label: 'TikTok Caption', icon: '🎵' },
    { value: 'facebook', label: 'Facebook Post', icon: '👥' },
  ]

  const handlePlatformToggle = (platform) => {
    setPlatforms(prev => 
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    )
  }

  const handleRepurpose = async () => {
    if (!content.trim()) {
      setError('Please enter content to repurpose')
      return
    }

    if (platforms.length === 0) {
      setError('Please select at least one platform')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const prompt = `Repurpose this content for ${platforms.join(', ')}: ${content}`
      const result = await openaiService.generateContent(prompt, 'repurpose')
      setRepurposedContent(result)
    } catch (err) {
      setError('Failed to repurpose content. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(repurposedContent)
  }

  const handleDownload = () => {
    const blob = new Blob([repurposedContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'repurposed-content.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto">
          <Repeat className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Content Repurposer
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform long-form content into engaging social media posts across multiple platforms.
        </p>
      </div>

      {/* Input Form */}
      <Card variant="elevated" className="p-6 md:p-8">
        <div className="space-y-6">
          <FormInput
            label="Original Content"
            variant="textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your blog post, article, video transcript, or any long-form content here..."
            error={error && !content.trim() ? error : ''}
            className="min-h-[200px]"
          />

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Select Platforms
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {platformOptions.map((platform) => (
                <button
                  key={platform.value}
                  onClick={() => handlePlatformToggle(platform.value)}
                  className={`p-4 rounded-lg border text-sm font-medium transition-colors flex items-center space-x-2 ${
                    platforms.includes(platform.value)
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                  }`}
                >
                  <span className="text-lg">{platform.icon}</span>
                  <span>{platform.label}</span>
                </button>
              ))}
            </div>
            {error && platforms.length === 0 && (
              <p className="text-sm text-red-600">{error}</p>
            )}
          </div>

          <Button 
            onClick={handleRepurpose} 
            disabled={loading || !content.trim() || platforms.length === 0}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Repurposing Content...
              </>
            ) : (
              'Repurpose Content'
            )}
          </Button>
        </div>
      </Card>

      {/* Repurposed Content */}
      {repurposedContent && (
        <Card variant="elevated" className="p-6 md:p-8 animate-fade-in">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Repurposed Content
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy All
                </Button>
                <Button variant="outline" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono leading-relaxed">
                {repurposedContent}
              </pre>
            </div>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6 bg-purple-50 border-purple-200">
        <h3 className="font-semibold text-purple-900 mb-3">💡 Pro Tips</h3>
        <ul className="space-y-2 text-sm text-purple-800">
          <li>• Include key statistics or quotes for better repurposing</li>
          <li>• Longer content (500+ words) produces better variations</li>
          <li>• Each platform has unique character limits and best practices</li>
          <li>• Review and customize the output to match your brand voice</li>
        </ul>
      </Card>
    </div>
  )
}

export default ContentRepurposer