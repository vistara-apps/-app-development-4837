import React, { useState } from 'react'
import { 
  Calendar, 
  Download, 
  Filter,
  TrendingUp,
  AlertTriangle,
  Users,
  Clock
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { useApp } from '../context/AppContext'

const Analytics = () => {
  const { websites, errorEvents } = useApp()
  const [selectedWebsite, setSelectedWebsite] = useState('all')
  const [dateRange, setDateRange] = useState('7d')

  // Mock analytics data
  const errorTrendsData = [
    { date: '12/14', '404': 15, '500': 3, '503': 1 },
    { date: '12/15', '404': 12, '500': 5, '503': 2 },
    { date: '12/16', '404': 18, '500': 2, '503': 0 },
    { date: '12/17', '404': 8, '500': 4, '503': 1 },
    { date: '12/18', '404': 22, '500': 6, '503': 3 },
    { date: '12/19', '404': 6, '500': 1, '503': 0 },
    { date: '12/20', '404': 14, '500': 3, '503': 2 },
  ]

  const topErrorPages = [
    { url: '/movies/not-found', errors: 45, type: '404' },
    { url: '/api/stream/broken', errors: 18, type: '500' },
    { url: '/content/missing', errors: 12, type: '404' },
    { url: '/api/auth/timeout', errors: 8, type: '503' },
    { url: '/videos/deleted', errors: 6, type: '404' },
  ]

  const errorsByType = [
    { name: '404 Not Found', value: 65, color: '#fbbf24' },
    { name: '500 Server Error', value: 26, color: '#ef4444' },
    { name: '503 Service Unavailable', value: 9, color: '#f97316' },
  ]

  const conversionData = [
    { page: '404 - Movies', leads: 23, views: 156, rate: 14.7 },
    { page: '404 - Content', leads: 18, views: 134, rate: 13.4 },
    { page: '500 - Stream', leads: 12, views: 89, rate: 13.5 },
    { page: '404 - Videos', leads: 8, views: 67, rate: 11.9 },
  ]

  const totalErrors = errorEvents.length
  const averageResponseTime = 2.3
  const totalLeads = 61
  const conversionRate = 13.2

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Analytics</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Track error patterns, user behavior, and page performance
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <button className="btn-secondary flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </button>
          <button className="btn-secondary flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Website
              </label>
              <select 
                value={selectedWebsite} 
                onChange={(e) => setSelectedWebsite(e.target.value)}
                className="form-input"
              >
                <option value="all">All Websites</option>
                {websites.map(site => (
                  <option key={site.websiteId} value={site.websiteId}>
                    {site.domain}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Date Range
              </label>
              <select 
                value={dateRange} 
                onChange={(e) => setDateRange(e.target.value)}
                className="form-input"
              >
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
          </div>
          <div className="flex items-center text-sm text-text-secondary">
            <Calendar className="h-4 w-4 mr-1" />
            Last updated: 2 minutes ago
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Errors</p>
              <p className="text-2xl font-semibold text-text-primary">{totalErrors}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">12% decrease</span>
            <span className="text-text-secondary ml-1">vs last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Avg Response Time</p>
              <p className="text-2xl font-semibold text-text-primary">{averageResponseTime}s</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">0.3s faster</span>
            <span className="text-text-secondary ml-1">vs last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Lead Captures</p>
              <p className="text-2xl font-semibold text-text-primary">{totalLeads}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">28% increase</span>
            <span className="text-text-secondary ml-1">vs last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Conversion Rate</p>
              <p className="text-2xl font-semibold text-text-primary">{conversionRate}%</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">2.1% increase</span>
            <span className="text-text-secondary ml-1">vs last week</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Error Trends */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Error Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={errorTrendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line type="monotone" dataKey="404" stroke="#fbbf24" strokeWidth={2} />
                <Line type="monotone" dataKey="500" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="503" stroke="#f97316" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Error Distribution */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Error Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={errorsByType}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {errorsByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {errorsByType.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text-secondary">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-text-primary">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Error Pages */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Top Error Pages</h3>
          <div className="space-y-3">
            {topErrorPages.map((page, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {page.url}
                  </p>
                  <div className="flex items-center mt-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      page.type === '404' ? 'bg-yellow-100 text-yellow-800' :
                      page.type === '500' ? 'bg-red-100 text-red-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {page.type}
                    </span>
                  </div>
                </div>
                <div className="ml-4 text-right">
                  <p className="text-sm font-medium text-text-primary">{page.errors}</p>
                  <p className="text-xs text-text-secondary">errors</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion Performance */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Lead Capture Performance</h3>
          <div className="space-y-3">
            {conversionData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.page}</p>
                  <p className="text-xs text-text-secondary">{item.views} views</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{item.leads} leads</p>
                  <p className={`text-xs font-medium ${
                    item.rate > 13 ? 'text-green-600' : 'text-text-secondary'
                  }`}>
                    {item.rate}% rate
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics