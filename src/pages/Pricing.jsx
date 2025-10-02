import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Zap, RefreshCw, BarChart3, X, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'
import { Button } from '../components/Button'

const plans = [
  {
    id: 'express',
    name: '48-Hour Express',
    price: 49,
    type: 'one-time',
    popular: true,
    description: 'Perfect for urgent portfolio needs',
    features: [
      'Custom portfolio in 48 hours',
      '2 revision rounds included',
      'Industry-matched template',
      'One-click publishing',
      'Custom domain support',
      'Basic analytics (3 months)',
      'Designer consultation call'
    ],
    notIncluded: [
      'Ongoing updates',
      'Advanced analytics',
      'Priority support'
    ]
  },
  {
    id: 'student',
    name: 'Student Package',
    price: 29,
    type: 'monthly',
    popular: false,
    description: 'Affordable portfolio for students',
    features: [
      'Student-optimized templates',
      'Portfolio in 24 hours',
      '1 revision round',
      'Basic publishing',
      'Student domain (.student)',
      'Entry-level showcases',
      'Career tips & resources'
    ],
    notIncluded: [
      'Custom domain',
      'Advanced analytics',
      'Priority designer'
    ],
    requirement: 'Valid .edu email required'
  },
  {
    id: 'refresh',
    name: 'Monthly Refresh',
    price: 99,
    type: 'monthly',
    popular: false,
    description: 'For active professionals',
    features: [
      'Unlimited content updates',
      'Monthly design refresh',
      'SEO optimization',
      'Advanced analytics',
      'Priority support',
      'A/B testing',
      'Conversion optimization',
      'Monthly strategy call'
    ],
    notIncluded: []
  },
  {
    id: 'audit',
    name: 'Conversion Audit',
    price: 149,
    type: 'one-time',
    popular: false,
    description: 'Optimize your existing portfolio',
    features: [
      'Expert portfolio review',
      'Conversion analysis',
      'Detailed PDF report',
      'Heatmap analysis (7 days)',
      'Prioritized recommendations',
      'Design mockups',
      'Implementation roadmap'
    ],
    notIncluded: [
      'Actual implementation',
      'Ongoing monitoring'
    ]
  }
]

const faqs = [
  {
    question: 'What if I\'m not happy with my portfolio?',
    answer: 'We offer 2 revision rounds with every Express package to ensure you love your portfolio. If you\'re still not satisfied, we offer a full refund within 7 days.'
  },
  {
    question: 'Can I upgrade from Student to Express package?',
    answer: 'Absolutely! Students can upgrade to Express at any time and receive a $20 discount. Just contact our support team.'
  },
  {
    question: 'How fast is the 48-hour delivery really?',
    answer: 'We guarantee your portfolio will be published within 48 hours of payment. Most portfolios are delivered in 36 hours. We track our performance and maintain a 98% on-time delivery rate.'
  },
  {
    question: 'What happens after my portfolio is published?',
    answer: 'You get full control of your portfolio with our dashboard. You can track analytics, request updates (paid), and manage your domain. We also provide ongoing tips for portfolio optimization.'
  },
  {
    question: 'Do you provide hosting and domain management?',
    answer: 'Yes! All portfolios include fast, secure hosting with SSL certificates. Custom domain setup is included in Express packages. We handle all the technical aspects so you can focus on your work.'
  }
]

export function Pricing() {
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [showFAQ, setShowFAQ] = useState(false)

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId)
    if (planId === 'express') {
      navigate('/intake')
    } else {
      // For other plans, you would integrate with payment system
      console.log(`Selected plan: ${planId}`)
    }
  }

  return (
    <div className="min-h-screen bg-bg py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Choose your perfect package
          </h1>
          <p className="text-xl text-textMuted max-w-3xl mx-auto">
            From urgent 48-hour delivery to ongoing portfolio management, 
            we have a solution for every professional need and budget.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {plans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white text-sm font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {plan.id === 'express' && <Zap className="w-6 h-6 text-primary" />}
                  {plan.id === 'student' && <BarChart3 className="w-6 h-6 text-primary" />}
                  {plan.id === 'refresh' && <RefreshCw className="w-6 h-6 text-primary" />}
                  {plan.id === 'audit' && <BarChart3 className="w-6 h-6 text-primary" />}
                </div>
                
                <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                <p className="text-textMuted text-sm mb-4">{plan.description}</p>
                
                <div className="mb-4">
                  <span className="text-3xl font-bold">${plan.price}</span>
                  <span className="text-textMuted">
                    {plan.type === 'monthly' ? '/month' : ' one-time'}
                  </span>
                </div>
                
                {plan.requirement && (
                  <p className="text-xs text-accent">{plan.requirement}</p>
                )}
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.notIncluded.map((feature, index) => (
                    <div key={index} className="flex items-start opacity-50">
                      <X className="w-5 h-5 text-textMuted mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-textMuted">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full" 
                  variant={plan.popular ? 'primary' : 'secondary'}
                  onClick={() => handleSelectPlan(plan.id)}
                >
                  {plan.id === 'express' ? 'Start Your Portfolio' : 
                   plan.id === 'student' ? 'Get Student Discount' :
                   plan.id === 'refresh' ? 'Subscribe Now' : 'Order Audit'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Feature Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">Feature</th>
                    <th className="text-center py-3 px-4">Express</th>
                    <th className="text-center py-3 px-4">Student</th>
                    <th className="text-center py-3 px-4">Refresh</th>
                    <th className="text-center py-3 px-4">Audit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 font-medium">Delivery Time</td>
                    <td className="text-center py-3 px-4">48 hours</td>
                    <td className="text-center py-3 px-4">24 hours</td>
                    <td className="text-center py-3 px-4">5 days</td>
                    <td className="text-center py-3 px-4">7-10 days</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 font-medium">Revisions</td>
                    <td className="text-center py-3 px-4">2 rounds</td>
                    <td className="text-center py-3 px-4">1 round</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                    <td className="text-center py-3 px-4">N/A</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 font-medium">Custom Domain</td>
                    <td className="text-center py-3 px-4"><Check className="w-5 h-5 text-success mx-auto" /></td>
                    <td className="text-center py-3 px-4"><X className="w-5 h-5 text-textMuted mx-auto" /></td>
                    <td className="text-center py-3 px-4"><Check className="w-5 h-5 text-success mx-auto" /></td>
                    <td className="text-center py-3 px-4">N/A</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Analytics</td>
                    <td className="text-center py-3 px-4">3 months</td>
                    <td className="text-center py-3 px-4">Basic</td>
                    <td className="text-center py-3 px-4">Advanced</td>
                    <td className="text-center py-3 px-4">7-day tracking</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-2xl">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-border last:border-b-0 pb-4 last:pb-0">
                  <button
                    className="flex justify-between items-center w-full text-left py-2"
                    onClick={() => setShowFAQ(showFAQ === index ? false : index)}
                  >
                    <h3 className="font-semibold">{faq.question}</h3>
                    <span className="text-textMuted">
                      {showFAQ === index ? '−' : '+'}
                    </span>
                  </button>
                  {showFAQ === index && (
                    <p className="text-textMuted mt-2 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold mb-4">
            Ready to launch your portfolio?
          </h2>
          <p className="text-textMuted mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who've accelerated their careers with PortfolioRocket
          </p>
          <Button size="lg" onClick={() => handleSelectPlan('express')}>
            Start Your 48-Hour Portfolio
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}