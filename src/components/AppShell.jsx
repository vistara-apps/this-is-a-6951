import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Menu, 
  X, 
  Rocket, 
  LayoutDashboard, 
  Palette, 
  BarChart3, 
  CreditCard,
  Zap 
} from 'lucide-react'
import { Button } from './Button'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Templates', href: '/templates', icon: Palette },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Pricing', href: '/pricing', icon: CreditCard },
]

export function AppShell({ children, variant = 'default' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isHomePage = location.pathname === '/'

  if (variant === 'minimal' || isHomePage) {
    return (
      <div className="min-h-screen bg-bg">
        <nav className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="flex items-center space-x-2">
                <Rocket className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold">PortfolioRocket</span>
              </Link>

              <div className="hidden md:flex items-center space-x-8">
                <Link to="/templates" className="text-textMuted hover:text-text transition-colors">
                  Templates
                </Link>
                <Link to="/pricing" className="text-textMuted hover:text-text transition-colors">
                  Pricing
                </Link>
                <Link to="/analytics" className="text-textMuted hover:text-text transition-colors">
                  Examples
                </Link>
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
                <Button variant="primary" size="sm" asChild>
                  <Link to="/intake">Get Started</Link>
                </Button>
              </div>

              <button
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border bg-surface">
              <div className="px-4 py-6 space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="block text-textMuted hover:text-text transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 space-y-2">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Sign In
                  </Button>
                  <Button variant="primary" size="sm" className="w-full" asChild>
                    <Link to="/intake">Get Started</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </nav>
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="hidden lg:block w-64 bg-surface border-r border-border">
        <div className="p-6">
          <Link to="/" className="flex items-center space-x-2">
            <Rocket className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">PortfolioRocket</span>
          </Link>
        </div>

        <nav className="px-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-textMuted hover:text-text hover:bg-surfaceElevated'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <div className="card p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-5 h-5 text-accent" />
              <span className="font-semibold">Express Package</span>
            </div>
            <p className="text-sm text-textMuted mb-3">
              Get your portfolio in 48 hours
            </p>
            <Button variant="primary" size="sm" className="w-full">
              $49 - Start Now
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:pl-0">
        {/* Mobile header */}
        <header className="lg:hidden border-b border-border bg-surface p-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Rocket className="w-6 h-6 text-primary" />
              <span className="font-bold">PortfolioRocket</span>
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </header>

        {children}
      </main>
    </div>
  )
}