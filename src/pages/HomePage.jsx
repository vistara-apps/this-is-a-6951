import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  Clock, 
  Palette, 
  BarChart3, 
  Zap, 
  CheckCircle, 
  Star,
  Users,
  TrendingUp
} from 'lucide-react'
import { Button } from '../components/Button'
import { Card, CardContent } from '../components/Card'

const features = [
  {
    icon: Clock,
    title: '48-Hour Express Delivery',
    description: 'Get your custom portfolio designed and deployed in just 48 hours with 2 revision rounds included.',
  },
  {
    icon: Palette,
    title: 'Smart Template Matching',
    description: 'AI-powered algorithm suggests the perfect template based on your industry and work samples.',
  },
  {
    icon: BarChart3,
    title: 'Conversion Analytics',
    description: 'Track visitor behavior, project views, and contact form submissions with detailed insights.',
  },
  {
    icon: Zap,
    title: 'One-Click Publishing',
    description: 'Deploy instantly with custom domains, SSL, CDN, and performance optimization included.',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'UX Designer',
    content: 'Got my dream job at Google thanks to my PortfolioRocket portfolio. The 48-hour turnaround saved me when I had a last-minute interview.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Freelance Developer',
    content: 'My client inquiries increased 300% after launching my new portfolio. The analytics showed exactly what was working.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Photographer',
    content: 'Finally a portfolio that showcases my work beautifully. The template matched my style perfectly and loads super fast.',
    rating: 5,
  },
]

const stats = [
  { label: 'Portfolios Launched', value: '2,847' },
  { label: 'Average Time to Deploy', value: '36 hours' },
  { label: 'Client Inquiries Increase', value: '240%' },
  { label: 'Happy Customers', value: '98%' },
]

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-bg via-surface to-bg">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10"></div>
        
        {/* Floating elements for visual appeal */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary mb-6">
              <Zap className="w-4 h-4 mr-2" />
              Launch in 48 hours or less
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Launch your dream portfolio in{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                48 hours
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-textMuted max-w-3xl mx-auto leading-relaxed">
              Beautiful, converting, effortless. Stop struggling with DIY builders and get a professional portfolio that actually wins you clients and jobs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button size="lg" asChild className="group">
                <Link to="/intake">
                  Start Your Portfolio
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg">
                View Examples
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-8 pt-12 text-sm text-textMuted">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                No technical skills required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                2 revision rounds included
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Custom domain support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-textMuted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything you need to launch and succeed
            </h2>
            <p className="text-xl text-textMuted max-w-3xl mx-auto">
              From smart intake forms to conversion analytics, we've built every feature you need to create a portfolio that actually works.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 group hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-textMuted leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              From idea to live portfolio in 3 simple steps
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Complete Smart Intake</h3>
              <p className="text-textMuted">
                Answer our guided questionnaire about your work, goals, and brand preferences. Takes just 5-7 minutes.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Designer Gets to Work</h3>
              <p className="text-textMuted">
                Our expert designer creates your custom portfolio using the perfect template and your brand guidelines.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Launch & Track</h3>
              <p className="text-textMuted">
                Your portfolio goes live with analytics tracking. Monitor performance and request updates anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Loved by creatives, trusted by professionals
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-textMuted mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-textMuted">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to launch your dream portfolio?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Stop procrastinating and start converting. Get your professional portfolio in 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90" asChild>
              <Link to="/intake">
                Start Your 48-Hour Portfolio - $49
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="text-white border-white hover:bg-white/10">
              View Pricing Plans
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}