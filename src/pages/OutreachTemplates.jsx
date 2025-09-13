import React, { useState } from 'react'
import { MessageSquare, Loader2, Copy, Download } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import FormInput from '../components/ui/FormInput'
import openaiService from '../services/openai'

const OutreachTemplates = () => {
  const [purpose, setPurpose] = useState('')
  const [audience, setAudience] = useState('')
  const [tone, setTone] = useState('professional')
  const [templateType, setTemplateType] = useState('email')
  const [templates, setTemplates] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const tones = [
    { value: 'professional', label: 'Professional' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'casual', label: 'Casual' },
    { value: 'formal', label: 'Formal' },
  ]

  const templateTypes = [
    { value: 'email', label: 'Email', icon: '📧' },
    { value: 'dm', label: 'Social Media DM', icon: '💬' },
    { value: 'influencer', label: 'Influencer Outreach', icon: '🌟' },
    { value: 'networking', label: 'Networking', icon: '🤝' },
  ]

  const handleGenerate = async () => {
    if (!purpose.trim() || !audience.trim()) {
      setError('Please fill in all required fields')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const prompt = `Create ${templateType} outreach templates for: ${purpose}. Target audience: ${audience}. Tone: ${tone}.`
      const result = await openaiService.generateContent(prompt, 'outreach')
      setTemplates(result)
    } catch (err) {
      setError('Failed to generate templates. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(templates)
  }

  const handleDownload = () => {
    const blob = new Blob([templates], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'outreach-templates.txt'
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
          <MessageSquare className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Outreach Templates
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Generate personalized outreach templates for partnerships, networking, and audience growth.
        </p>
      </div>

      {/* Input Form */}
      <Card variant="elevated" className="p-6 md:p-8">
        <div className="space-y-6">
          <FormInput
            label="Outreach Purpose *"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="e.g., Collaborate on a podcast, Partnership proposal, User feedback request"
            error={error && !purpose.trim() ? 'Purpose is required' : ''}
          />

          <FormInput
            label="Target Audience *"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g., Tech startup founders, Content creators, Industry experts"
            error={error && !audience.trim() ? 'Target audience is required' : ''}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Template Type
              </label>
              <div className="space-y-2">
                {templateTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setTemplateType(type.value)}
                    className={`w-full p-3 rounded-lg border text-sm font-medium transition-colors flex items-center space-x-2 ${
                      templateType === type.value
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                    }`}
                  >
                    <span>{type.icon}</span>
                    <span>{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Tone
              </label>
              <div className="space-y-2">
                {tones.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTone(t.value)}
                    className={`w-full p-3 rounded-lg border text-sm font-medium transition-colors ${
                      tone === t.value
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button 
            onClick={handleGenerate} 
            disabled={loading || !purpose.trim() || !audience.trim()}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating Templates...
              </>
            ) : (
              'Generate Outreach Templates'
            )}
          </Button>
        </div>
      </Card>

      {/* Generated Templates */}
      {templates && (
        <Card variant="elevated" className="p-6 md:p-8 animate-fade-in">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Generated Templates
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono leading-relaxed">
                {templates}
              </pre>
            </div>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6 bg-orange-50 border-orange-200">
        <h3 className="font-semibold text-orange-900 mb-3">💡 Outreach Best Practices</h3>
        <ul className="space-y-2 text-sm text-orange-800">
          <li>• Research your recipient before reaching out</li>
          <li>• Personalize each message with specific details</li>
          <li>• Keep initial outreach concise and focused</li>
          <li>• Always provide clear value or mutual benefit</li>
          <li>• Follow up appropriately but don't spam</li>
          <li>• Use A/B testing to improve your templates</li>
        </ul>
      </Card>
    </div>
  )
}

export default OutreachTemplates