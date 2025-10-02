import { useState } from 'react'
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  BarChart3, 
  Eye, 
  Users, 
  Mail,
  ExternalLink,
  Plus,
  Download
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'
import { Button } from '../components/Button'

const mockProjects = [
  {
    id: 1,
    name: 'Personal Portfolio',
    status: 'completed',
    orderDate: '2024-01-15',
    deliveryDate: '2024-01-17',
    url: 'https://johndoe.portfoliorocket.com',
    type: 'Express 48hr',
    designer: 'Sarah Chen'
  },
  {
    id: 2,
    name: 'Photography Portfolio',
    status: 'in_progress',
    orderDate: '2024-01-20',
    deliveryDate: '2024-01-22',
    url: null,
    type: 'Express 48hr',
    designer: 'Marcus Johnson'
  }
]

const mockAnalytics = {
  totalViews: 1247,
  weeklyViews: 89,
  contactForms: 12,
  avgTimeOnSite: '2:34',
  topPages: [
    { page: 'Portfolio', views: 567 },
    { page: 'About', views: 234 },
    { page: 'Contact', views: 189 }
  ]
}

const getStatusIcon = (status) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="w-5 h-5 text-success" />
    case 'in_progress':
      return <Clock className="w-5 h-5 text-warning" />
    case 'review':
      return <AlertTriangle className="w-5 h-5 text-accent" />
    default:
      return <Clock className="w-5 h-5 text-textMuted" />
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'completed':
      return 'Live'
    case 'in_progress':
      return 'In Progress'
    case 'review':
      return 'Ready for Review'
    default:
      return 'Pending'
  }
}

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-textMuted">Track your portfolio projects and performance</p>
        </div>
        
        <Button className="group">
          <Plus className="w-4 h-4 mr-2" />
          New Portfolio
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Total Views</p>
                <p className="text-2xl font-bold">{mockAnalytics.totalViews.toLocaleString()}</p>
              </div>
              <Eye className="w-8 h-8 text-primary" />
            </div>
            <p className="text-xs text-success mt-2">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Weekly Views</p>
                <p className="text-2xl font-bold">{mockAnalytics.weeklyViews}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-accent" />
            </div>
            <p className="text-xs text-success mt-2">+5% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Contact Forms</p>
                <p className="text-2xl font-bold">{mockAnalytics.contactForms}</p>
              </div>
              <Mail className="w-8 h-8 text-success" />
            </div>
            <p className="text-xs text-success mt-2">+3 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Avg. Time on Site</p>
                <p className="text-2xl font-bold">{mockAnalytics.avgTimeOnSite}</p>
              </div>
              <Users className="w-8 h-8 text-warning" />
            </div>
            <p className="text-xs text-success mt-2">+0:15 improvement</p>
          </CardContent>
        </Card>
      </div>

      {/* Projects Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Your Portfolios
                <Button variant="ghost" size="sm">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(project.status)}
                      <div>
                        <h3 className="font-medium">{project.name}</h3>
                        <p className="text-sm text-textMuted">
                          {project.type} • Designer: {project.designer}
                        </p>
                        <p className="text-xs text-textMuted">
                          Ordered: {new Date(project.orderDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        project.status === 'completed' ? 'bg-success/10 text-success' :
                        project.status === 'in_progress' ? 'bg-warning/10 text-warning' :
                        'bg-accent/10 text-accent'
                      }`}>
                        {getStatusText(project.status)}
                      </span>
                      
                      {project.url && (
                        <Button variant="ghost" size="sm" asChild>
                          <a href={project.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="secondary" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Request Portfolio Update
              </Button>
              <Button variant="secondary" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Download Analytics Report
              </Button>
              <Button variant="secondary" className="w-full justify-start">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Detailed Analytics
              </Button>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Monthly Refresh</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-textMuted mb-4">
                Keep your portfolio fresh with unlimited updates
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Plan:</span>
                  <span className="text-textMuted">Free Tier</span>
                </div>
                <div className="flex justify-between">
                  <span>Updates Used:</span>
                  <span className="text-textMuted">0/1</span>
                </div>
              </div>
              <Button className="w-full mt-4">
                Upgrade to Monthly Refresh
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-success mt-0.5" />
              <div>
                <p className="text-sm font-medium">Portfolio published successfully</p>
                <p className="text-xs text-textMuted">Your Personal Portfolio is now live at johndoe.portfoliorocket.com</p>
                <p className="text-xs text-textMuted">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium">Design review requested</p>
                <p className="text-xs text-textMuted">Designer Sarah Chen has uploaded your portfolio draft for review</p>
                <p className="text-xs text-textMuted">1 day ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Users className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">Designer assigned</p>
                <p className="text-xs text-textMuted">Sarah Chen has been assigned to your Express 48hr portfolio project</p>
                <p className="text-xs text-textMuted">2 days ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}