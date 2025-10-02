import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  ArrowRight, 
  Upload, 
  CheckCircle, 
  Palette,
  Target,
  User,
  Briefcase,
  Link as LinkIcon
} from 'lucide-react'
import { Button } from '../components/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'

const steps = [
  { id: 1, name: 'About You', icon: User },
  { id: 2, name: 'Your Work', icon: Briefcase },
  { id: 3, name: 'Brand & Style', icon: Palette },
  { id: 4, name: 'Goals', icon: Target },
  { id: 5, name: 'Review', icon: CheckCircle },
]

const industries = [
  'Web Development', 'Graphic Design', 'Photography', 'Writing', 
  'Marketing', 'UX/UI Design', 'Illustration', 'Video Production',
  'Architecture', 'Music', 'Consulting', 'Other'
]

const portfolioGoals = [
  'Land a full-time job', 'Get freelance clients', 'Attract investors',
  'Build personal brand', 'Showcase side projects', 'Apply to programs'
]

const stylePreferences = [
  'Clean & Minimal', 'Bold & Creative', 'Professional & Corporate',
  'Artistic & Expressive', 'Modern & Trendy', 'Classic & Timeless'
]

export function IntakeWizard() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: About You
    name: '',
    email: '',
    industry: '',
    experience: '',
    bio: '',
    
    // Step 2: Your Work
    workSamples: [],
    portfolioUrl: '',
    achievements: '',
    testimonials: '',
    
    // Step 3: Brand & Style
    stylePreference: '',
    colors: '',
    inspirationUrls: '',
    
    // Step 4: Goals
    primaryGoal: '',
    targetAudience: '',
    timeline: '',
    additionalNotes: ''
  })

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const submitForm = () => {
    // In a real app, this would submit to your API
    console.log('Form submitted:', formData)
    // Redirect to payment
    navigate('/pricing?package=express')
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name *</label>
              <input
                type="text"
                className="input-base w-full"
                value={formData.name}
                onChange={(e) => updateFormData('name', e.target.value)}
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email Address *</label>
              <input
                type="email"
                className="input-base w-full"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                placeholder="john@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Industry/Field *</label>
              <select
                className="input-base w-full"
                value={formData.industry}
                onChange={(e) => updateFormData('industry', e.target.value)}
              >
                <option value="">Select your industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Years of Experience</label>
              <select
                className="input-base w-full"
                value={formData.experience}
                onChange={(e) => updateFormData('experience', e.target.value)}
              >
                <option value="">Select experience level</option>
                <option value="0-1">0-1 years (Student/Entry-level)</option>
                <option value="2-3">2-3 years</option>
                <option value="4-7">4-7 years</option>
                <option value="8+">8+ years (Senior)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Professional Bio</label>
              <textarea
                className="input-base w-full h-32"
                value={formData.bio}
                onChange={(e) => updateFormData('bio', e.target.value)}
                placeholder="Tell us about yourself, your background, and what makes you unique..."
              />
            </div>
          </div>
        )
        
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Work Samples *</label>
              <p className="text-sm text-textMuted mb-3">
                Upload your best work or provide URLs to online portfolios
              </p>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-textMuted mx-auto mb-4" />
                <p className="text-textMuted mb-2">Drag & drop files or click to browse</p>
                <p className="text-xs text-textMuted">JPG, PNG, PDF up to 10MB each</p>
                <Button variant="secondary" className="mt-4">
                  Choose Files
                </Button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Current Portfolio URL</label>
              <input
                type="url"
                className="input-base w-full"
                value={formData.portfolioUrl}
                onChange={(e) => updateFormData('portfolioUrl', e.target.value)}
                placeholder="https://yourportfolio.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Key Achievements</label>
              <textarea
                className="input-base w-full h-24"
                value={formData.achievements}
                onChange={(e) => updateFormData('achievements', e.target.value)}
                placeholder="Awards, publications, notable projects, metrics..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Client Testimonials</label>
              <textarea
                className="input-base w-full h-24"
                value={formData.testimonials}
                onChange={(e) => updateFormData('testimonials', e.target.value)}
                placeholder="Paste any testimonials or reviews you'd like to include..."
              />
            </div>
          </div>
        )
        
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Design Style Preference *</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {stylePreferences.map(style => (
                  <label key={style} className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      name="style"
                      value={style}
                      checked={formData.stylePreference === style}
                      onChange={(e) => updateFormData('stylePreference', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      formData.stylePreference === style ? 'border-primary bg-primary' : 'border-border'
                    }`} />
                    {style}
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Brand Colors</label>
              <input
                type="text"
                className="input-base w-full"
                value={formData.colors}
                onChange={(e) => updateFormData('colors', e.target.value)}
                placeholder="e.g., Blue, green, or hex codes #007bff, #28a745"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Inspiration URLs</label>
              <textarea
                className="input-base w-full h-24"
                value={formData.inspirationUrls}
                onChange={(e) => updateFormData('inspirationUrls', e.target.value)}
                placeholder="Share links to portfolios, websites, or designs you love..."
              />
            </div>
          </div>
        )
        
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Primary Goal *</label>
              <div className="space-y-2">
                {portfolioGoals.map(goal => (
                  <label key={goal} className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      name="goal"
                      value={goal}
                      checked={formData.primaryGoal === goal}
                      onChange={(e) => updateFormData('primaryGoal', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      formData.primaryGoal === goal ? 'border-primary bg-primary' : 'border-border'
                    }`} />
                    {goal}
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Target Audience</label>
              <input
                type="text"
                className="input-base w-full"
                value={formData.targetAudience}
                onChange={(e) => updateFormData('targetAudience', e.target.value)}
                placeholder="e.g., Hiring managers at tech companies, small business owners..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Timeline</label>
              <select
                className="input-base w-full"
                value={formData.timeline}
                onChange={(e) => updateFormData('timeline', e.target.value)}
              >
                <option value="">When do you need this?</option>
                <option value="asap">ASAP (Express 48hr)</option>
                <option value="week">Within a week</option>
                <option value="month">Within a month</option>
                <option value="flexible">I'm flexible</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Additional Notes</label>
              <textarea
                className="input-base w-full h-24"
                value={formData.additionalNotes}
                onChange={(e) => updateFormData('additionalNotes', e.target.value)}
                placeholder="Anything else we should know? Special requirements, preferences, concerns..."
              />
            </div>
          </div>
        )
        
      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Review Your Information</h3>
              <p className="text-textMuted">
                Please review your information before proceeding to payment
              </p>
            </div>
            
            <div className="space-y-4">
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {formData.name}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Industry:</strong> {formData.industry}</p>
                  <p><strong>Experience:</strong> {formData.experience}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Design Preferences</h4>
                  <p><strong>Style:</strong> {formData.stylePreference}</p>
                  <p><strong>Colors:</strong> {formData.colors || 'Not specified'}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Goals</h4>
                  <p><strong>Primary Goal:</strong> {formData.primaryGoal}</p>
                  <p><strong>Timeline:</strong> {formData.timeline}</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <h4 className="font-semibold text-primary mb-2">What happens next?</h4>
              <ul className="text-sm space-y-1">
                <li>• Payment processing (secure checkout)</li>
                <li>• Designer assignment within 2 hours</li>
                <li>• Draft portfolio ready in 36 hours</li>
                <li>• 2 revision rounds included</li>
                <li>• Final portfolio published in 48 hours</li>
              </ul>
            </div>
          </div>
        )
        
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <h1 className="text-3xl font-bold mb-2">Smart Intake Wizard</h1>
          <p className="text-textMuted">
            Help us understand your needs so we can create the perfect portfolio for you
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = currentStep === step.id
              const isCompleted = currentStep > step.id
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isCompleted ? 'bg-success border-success text-white' :
                    isActive ? 'border-primary text-primary' :
                    'border-border text-textMuted'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      isActive ? 'text-text' : 'text-textMuted'
                    }`}>
                      {step.name}
                    </p>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      isCompleted ? 'bg-success' : 'bg-border'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Form Content */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{steps[currentStep - 1]?.name}</CardTitle>
          </CardHeader>
          <CardContent>
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="secondary"
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          {currentStep === steps.length ? (
            <Button onClick={submitForm}>
              Proceed to Payment - $49
            </Button>
          ) : (
            <Button onClick={nextStep}>
              Next Step
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}