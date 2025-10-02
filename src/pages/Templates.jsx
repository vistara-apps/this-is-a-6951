import { useState } from 'react'
import { ExternalLink, Eye, Heart, Filter } from 'lucide-react'
import { Card, CardContent } from '../components/Card'
import { Button } from '../components/Button'

const mockTemplates = [
  {
    id: 1,
    name: 'Developer Pro',
    industry: 'Web Development',
    previewUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    description: 'Clean, code-focused portfolio perfect for developers',
    features: ['GitHub integration', 'Live project demos', 'Tech stack showcase'],
    popular: true
  },
  {
    id: 2,
    name: 'Creative Studio',
    industry: 'Graphic Design',
    previewUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    description: 'Bold, visual-first design for creative professionals',
    features: ['Full-screen galleries', 'Animation effects', 'Custom layouts'],
    popular: false
  },
  {
    id: 3,
    name: 'Lens Master',
    industry: 'Photography',
    previewUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=400&h=300&fit=crop',
    description: 'Image-centric portfolio showcasing photography work',
    features: ['Lightbox galleries', 'Print shop integration', 'Client proofing'],
    popular: false
  },
  {
    id: 4,
    name: 'Writer\'s Corner',
    industry: 'Writing',
    previewUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop',
    description: 'Typography-focused design for writers and journalists',
    features: ['Article archives', 'Reading time estimates', 'Medium integration'],
    popular: false
  },
  {
    id: 5,
    name: 'UX Showcase',
    industry: 'UX/UI Design',
    previewUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=300&fit=crop',
    description: 'Process-driven portfolio for UX/UI designers',
    features: ['Case study layouts', 'Interactive prototypes', 'Design system docs'],
    popular: true
  },
  {
    id: 6,
    name: 'Marketing Maven',
    industry: 'Marketing',
    previewUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    description: 'Results-focused portfolio for marketing professionals',
    features: ['Campaign showcases', 'ROI metrics', 'Client testimonials'],
    popular: false
  }
]

const industries = ['All', 'Web Development', 'Graphic Design', 'Photography', 'Writing', 'UX/UI Design', 'Marketing']

export function Templates() {
  const [selectedIndustry, setSelectedIndustry] = useState('All')
  const [favorites, setFavorites] = useState(new Set())

  const toggleFavorite = (templateId) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(templateId)) {
      newFavorites.delete(templateId)
    } else {
      newFavorites.add(templateId)
    }
    setFavorites(newFavorites)
  }

  const filteredTemplates = selectedIndustry === 'All' 
    ? mockTemplates 
    : mockTemplates.filter(template => template.industry === selectedIndustry)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Portfolio Templates</h1>
        <p className="text-textMuted">
          Choose from our collection of industry-specific templates, each optimized for conversion
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-textMuted" />
          <span className="text-sm font-medium">Filter by industry:</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setSelectedIndustry(industry)}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                selectedIndustry === industry
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-textMuted hover:text-text hover:border-primary'
              }`}
            >
              {industry}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="group overflow-hidden hover:border-primary/50 transition-all duration-300">
            <div className="relative">
              <img
                src={template.imageUrl}
                alt={template.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {template.popular && (
                <div className="absolute top-3 left-3 bg-accent text-white text-xs font-medium px-2 py-1 rounded-full">
                  Popular
                </div>
              )}
              
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={() => toggleFavorite(template.id)}
                  className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                    favorites.has(template.id)
                      ? 'bg-accent text-white'
                      : 'bg-black/20 text-white hover:bg-accent'
                  }`}
                >
                  <Heart className="w-4 h-4" />
                </button>
                
                <button className="p-2 rounded-full bg-black/20 text-white hover:bg-primary backdrop-blur-sm transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-3 left-3 right-3 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    Use Template
                  </Button>
                  <Button variant="secondary" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-lg">{template.name}</h3>
                <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                  {template.industry}
                </span>
              </div>
              
              <p className="text-textMuted text-sm mb-3">
                {template.description}
              </p>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Key Features:</h4>
                <ul className="text-xs text-textMuted space-y-1">
                  {template.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Need a custom template?
          </h2>
          <p className="text-textMuted mb-6 max-w-2xl mx-auto">
            Can't find the perfect template for your industry? Our designers can create a completely custom template just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Request Custom Template
            </Button>
            <Button variant="secondary" size="lg">
              Schedule Consultation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}