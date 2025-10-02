import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { Calendar, Download, TrendingUp, Users, Eye, Clock, MousePointer } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'
import { Button } from '../components/Button'

const mockVisitorData = [
  { date: 'Jan 15', views: 45, visitors: 32 },
  { date: 'Jan 16', views: 52, visitors: 38 },
  { date: 'Jan 17', views: 48, visitors: 35 },
  { date: 'Jan 18', views: 61, visitors: 42 },
  { date: 'Jan 19', views: 55, visitors: 39 },
  { date: 'Jan 20', views: 67, visitors: 48 },
  { date: 'Jan 21', views: 89, visitors: 62 },
]

const mockPageData = [
  { page: 'Portfolio', views: 567, percentage: 45 },
  { page: 'About', views: 234, percentage: 19 },
  { page: 'Contact', views: 189, percentage: 15 },
  { page: 'Case Studies', views: 156, percentage: 12 },
  { page: 'Resume', views: 112, percentage: 9 },
]

const mockTrafficSources = [
  { name: 'Direct', value: 45, color: '#8b5cf6' },
  { name: 'LinkedIn', value: 25, color: '#ec4899' },
  { name: 'Google', value: 15, color: '#10b981' },
  { name: 'Twitter', value: 10, color: '#f59e0b' },
  { name: 'Other', value: 5, color: '#6b7280' },
]

const timeRanges = [
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Last 3 months', value: '3m' },
  { label: 'Last year', value: '1y' },
]

export function Analytics() {
  const [selectedRange, setSelectedRange] = useState('7d')

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Portfolio Analytics</h1>
          <p className="text-textMuted">
            Track your portfolio performance and visitor behavior
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="input-base"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Total Views</p>
                <p className="text-2xl font-bold">1,247</p>
              </div>
              <Eye className="w-8 h-8 text-primary" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-success mr-1" />
              <span className="text-success">+12%</span>
              <span className="text-textMuted ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Unique Visitors</p>
                <p className="text-2xl font-bold">892</p>
              </div>
              <Users className="w-8 h-8 text-accent" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-success mr-1" />
              <span className="text-success">+8%</span>
              <span className="text-textMuted ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Avg. Session</p>
                <p className="text-2xl font-bold">2:34</p>
              </div>
              <Clock className="w-8 h-8 text-warning" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-success mr-1" />
              <span className="text-success">+15%</span>
              <span className="text-textMuted ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Contact Rate</p>
                <p className="text-2xl font-bold">1.3%</p>
              </div>
              <MousePointer className="w-8 h-8 text-success" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-success mr-1" />
              <span className="text-success">+0.3%</span>
              <span className="text-textMuted ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Visitor Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Visitor Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockVisitorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 18%)" />
                <XAxis dataKey="date" stroke="hsl(240, 5%, 65%)" />
                <YAxis stroke="hsl(240, 5%, 65%)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(240, 8%, 8%)', 
                    border: '1px solid hsl(240, 6%, 18%)',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="views" 
                  stroke="hsl(262, 83%, 58%)" 
                  strokeWidth={2}
                  name="Page Views"
                />
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="hsl(339, 82%, 58%)" 
                  strokeWidth={2}
                  name="Unique Visitors"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockTrafficSources}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {mockTrafficSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Page Performance */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Page Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockPageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 18%)" />
                  <XAxis dataKey="page" stroke="hsl(240, 5%, 65%)" />
                  <YAxis stroke="hsl(240, 5%, 65%)" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(240, 8%, 8%)', 
                      border: '1px solid hsl(240, 6%, 18%)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="views" fill="hsl(262, 83%, 58%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Top Pages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPageData.map((page, index) => (
                  <div key={page.page} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center justify-center w-6 h-6 bg-primary/10 text-primary text-xs font-medium rounded">
                        {index + 1}
                      </span>
                      <span className="font-medium">{page.page}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{page.views}</div>
                      <div className="text-xs text-textMuted">{page.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <h4 className="font-medium text-success mb-1">Great Performance!</h4>
                <p className="text-sm text-textMuted">
                  Your portfolio page has 89% engagement rate
                </p>
              </div>
              
              <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                <h4 className="font-medium text-warning mb-1">Optimize Contact</h4>
                <p className="text-sm text-textMuted">
                  Consider adding more call-to-action buttons
                </p>
              </div>
              
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                <h4 className="font-medium text-primary mb-1">Tip</h4>
                <p className="text-sm text-textMuted">
                  LinkedIn drives quality traffic to your portfolio
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}