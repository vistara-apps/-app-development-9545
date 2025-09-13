import React, { useState } from 'react'
import { Check, Star, Zap } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      name: 'Free',
      price: { monthly: 0, annual: 0 },
      description: 'Perfect for getting started',
      features: [
        '5 content outlines per month',
        '3 content repurposing sessions',
        '5 caption optimizations',
        'Basic templates',
        'Email support',
      ],
      limitations: [
        'Limited AI model access',
        'Basic output quality',
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: { monthly: 15, annual: 12 },
      description: 'For serious content creators',
      features: [
        'Unlimited content outlines',
        'Unlimited content repurposing',
        'Unlimited caption optimization',
        'Premium templates library',
        'Advanced AI models',
        'Export to multiple formats',
        'Priority support',
        'Custom brand voice training',
      ],
      limitations: [],
      cta: 'Start Pro Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: { monthly: 45, annual: 37 },
      description: 'For teams and agencies',
      features: [
        'Everything in Pro',
        'Team collaboration tools',
        'White-label exports',
        'API access',
        'Custom integrations',
        'Advanced analytics',
        'Dedicated account manager',
        'Custom AI model training',
        'Bulk content processing',
      ],
      limitations: [],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Header */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Choose Your <span className="gradient-text">Plan</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Start free and scale as you grow. All plans include our core AI-powered features.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4">
          <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              billingCycle === 'annual' ? 'bg-primary' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-500'}`}>
            Annual
          </span>
          {billingCycle === 'annual' && (
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Save 20%
            </span>
          )}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <Card
            key={plan.name}
            variant="elevated"
            className={`p-8 relative ${plan.popular ? 'ring-2 ring-primary transform scale-105' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  Most Popular
                </span>
              </div>
            )}

            <div className="space-y-6">
              {/* Plan Header */}
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-gray-600">{plan.description}</p>
                <div className="space-y-1">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-gray-900">
                      ${plan.price[billingCycle]}
                    </span>
                    <span className="text-gray-600">
                      /{billingCycle === 'monthly' ? 'month' : 'month'}
                    </span>
                  </div>
                  {billingCycle === 'annual' && plan.price.annual < plan.price.monthly && (
                    <p className="text-sm text-gray-500">
                      Billed annually (${plan.price.annual * 12}/year)
                    </p>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.limitations.length > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-2">Limitations:</p>
                    <ul className="space-y-1">
                      {plan.limitations.map((limitation, limitationIndex) => (
                        <li key={limitationIndex} className="text-sm text-gray-500">
                          • {limitation}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
                size="lg"
              >
                {plan.popular && <Zap className="w-4 h-4 mr-2" />}
                {plan.cta}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="text-center space-y-8">
        <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Can I cancel anytime?</h3>
            <p className="text-gray-600">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h3>
            <p className="text-gray-600">Yes! Pro and Business plans come with a 14-day free trial. No credit card required to start.</p>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-2">What AI models do you use?</h3>
            <p className="text-gray-600">We use the latest GPT models for content generation, with Pro and Business plans getting access to more advanced models.</p>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Do you offer refunds?</h3>
            <p className="text-gray-600">We offer a 30-day money-back guarantee for annual plans if you're not completely satisfied.</p>
          </Card>
        </div>
      </div>

      {/* Enterprise CTA */}
      <Card variant="elevated" className="p-8 md:p-12 text-center gradient-bg text-white">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Need Something Custom?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Large teams and enterprises can get custom pricing, dedicated support, and specialized features.
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-50">
            Contact Enterprise Sales
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Pricing