import React from 'react';
import { FileText, Repeat, MessageSquare, Mail } from 'lucide-react';

interface FeatureSectionProps {
  onFeatureSelect: (feature: 'outline' | 'repurpose' | 'optimize' | 'outreach') => void;
}

export function FeatureSection({ onFeatureSelect }: FeatureSectionProps) {
  const features = [
    {
      id: 'outline' as const,
      icon: FileText,
      title: 'Content Outline Generator',
      description: 'Transform broad topics into structured content outlines for blogs, videos, and presentations.',
      benefits: ['Saves hours of planning', 'Professional structure', 'Multiple content types']
    },
    {
      id: 'repurpose' as const,
      icon: Repeat,
      title: 'Content Repurposer',
      description: 'Break down long-form content into bite-sized social media assets across platforms.',
      benefits: ['Maximize content reach', 'Platform optimization', 'Consistent messaging']
    },
    {
      id: 'optimize' as const,
      icon: MessageSquare,
      title: 'Caption Optimizer',
      description: 'Enhance social media captions for better engagement with optimized calls-to-action.',
      benefits: ['Higher engagement', 'Better CTR', 'Trending hashtags']
    },
    {
      id: 'outreach' as const,
      icon: Mail,
      title: 'Outreach Templates',
      description: 'Generate personalized outreach messages for partnerships and audience communication.',
      benefits: ['Scalable outreach', 'Personal touch', 'Higher response rates']
    }
  ];

  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Create
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Four powerful tools to streamline your content creation workflow and maximize your impact.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="card hover:shadow-xl transition-all duration-300 cursor-pointer group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => onFeatureSelect(feature.id)}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 text-primary font-medium group-hover:text-blue-600 transition-colors">
                    Try this feature →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}