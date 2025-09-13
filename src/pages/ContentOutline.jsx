import React, { useState } from 'react'
import { FileText, Loader2, Download, Copy } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import FormInput from '../components/ui/FormInput'
import openaiService from '../services/openai'

const ContentOutline = () => {
  const [topic, setTopic] = useState('')
  const [contentType, setContentType] = useState('blog')
  const [outline, setOutline] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const contentTypes = [
    { value: 'blog', label: 'Blog Post' },
    { value: 'video', label: 'Video Script' },
    { value: 'presentation', label: 'Presentation' },
    { value: 'podcast', label: 'Podcast Episode' },
    { value: 'course', label: 'Online Course' },
  ]

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const prompt = `Create a detailed content outline for a ${contentType} about: ${topic}`
      const result = await openaiService.generateContent(prompt, 'outline')
      setOutline(result)
    } catch (err) {
      setError('Failed to generate outline. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(outline)
  }

  const handleDownload = () => {
    const blob = new Blob([outline], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${topic.replace(/\s+/g, '-').toLowerCase()}-outline.txt`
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
          <FileText className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Content Outline Generator
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform your broad ideas into structured, detailed content outlines ready for creation.
        </p>
      </div>

      {/* Input Form */}
      <Card variant="elevated" className="p-6 md:p-8">
        <div className="space-y-6">
          <FormInput
            label="Topic or Idea"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., How to build a personal brand on social media"
            error={error}
          />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Content Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {contentTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setContentType(type.value)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                    contentType === type.value
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <Button 
            onClick={handleGenerate} 
            disabled={loading || !topic.trim()}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating Outline...
              </>
            ) : (
              'Generate Content Outline'
            )}
          </Button>
        </div>
      </Card>

      {/* Generated Outline */}
      {outline && (
        <Card variant="elevated" className="p-6 md:p-8 animate-fade-in">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Generated Outline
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
                {outline}
              </pre>
            </div>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-3">💡 Pro Tips</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>• Be specific with your topic for more detailed outlines</li>
          <li>• Include your target audience in the topic description</li>
          <li>• Try different content types to see varied structure approaches</li>
          <li>• Use the outline as a starting point and customize it to your needs</li>
        </ul>
      </Card>
    </div>
  )
}

export default ContentOutline