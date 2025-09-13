import React from 'react'
import { Link } from 'react-router-dom'
import { FileText, Repeat, Target, MessageSquare, ArrowRight, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Home = () => {
  const features = [
    {
      icon: FileText,
      title: 'Content Outline Generator',
      description: 'Transform broad topics into structured content outlines for blogs, videos, and presentations.',
      href: '/outline',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Repeat,
      title: 'Content Repurposer',
      description: 'Break down long-form content into bite-sized social media assets and posts.',
      href: '/repurpose',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Target,
      title: 'Caption Optimizer',
      description: 'Enhance your social media captions for better engagement and click-through rates.',
      href: '/optimize',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: MessageSquare,
      title: 'Outreach Templates',
      description: 'Generate personalized outreach templates for partnerships and audience growth.',
      href: '/outreach',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const benefits = [
    'Save hours of content planning time',
    'Maximize reach of existing content',
    'Improve social media engagement',
    'Scale personalized communication',
    'Generate ideas when stuck',
    'Professional-quality output',
  ]

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-5"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Transform Ideas Into{' '}
              <span className="gradient-text">Engaging Content</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Effortlessly create structured outlines, repurpose content, optimize captions, 
              and generate personalized templates with AI-powered tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
              </Button>
              <Link to="/pricing" className="text-primary hover:text-blue-600 font-medium flex items-center">
                View Pricing <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Powerful AI Tools for Creators
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to create, optimize, and scale your content strategy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} variant="elevated" hoverable className="p-8">
                <Link to={feature.href} className="block">
                  <div className="space-y-4">
                    <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-primary font-medium">
                      Try it now <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Why Choose ContentSpark AI?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Join thousands of creators who are already saving time and creating better content with our AI-powered platform.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Card variant="elevated" className="p-8 transform rotate-2">
                <div className="space-y-4">
                  <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="w-5/6 h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </Card>
              <Card variant="elevated" className="absolute top-4 left-4 p-6 transform -rotate-1 bg-blue-50">
                <div className="text-sm text-blue-800 font-medium">
                  "ContentSpark AI helped me create a week's worth of social media content in just 30 minutes!"
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <Card variant="elevated" className="p-8 md:p-12 gradient-bg text-white">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Content Strategy?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Start creating engaging content that resonates with your audience. 
              Try ContentSpark AI free today.
            </p>
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-50">
              Start Free Trial
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}

export default Home