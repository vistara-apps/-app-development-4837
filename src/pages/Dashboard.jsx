import React from 'react'
import { 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Globe,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useApp } from '../context/AppContext'

const Dashboard = () => {
  const { websites, errorEvents } = useApp()

  // Mock analytics data
  const errorTrends = [
    { date: '12/16', errors: 12, uptime: 99.2 },
    { date: '12/17', errors: 8, uptime: 99.5 },
    { date: '12/18', errors: 15, uptime: 98.9 },
    { date: '12/19', errors: 6, uptime: 99.8 },
    { date: '12/20', errors: 9, uptime: 99.3 },
  ]

  const errorsByType = [
    { type: '404', count: 45, percentage: 65 },
    { type: '500', count: 18, percentage: 26 },
    { type: '503', count: 6, percentage: 9 },
  ]

  const totalErrors = errorEvents.length
  const averageUptime = 99.4
  const leadCaptures = 23
  const activeSites = websites.filter(w => w.monitoringEnabled).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Monitor your websites and track error analytics
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
            <Activity className="w-4 h-4 mr-1" />
            All systems operational
          </span>
        </div>
      </div>

      {/* Stats Grid */}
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
            <ArrowDownRight className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">12% decrease</span>
            <span className="text-text-secondary ml-1">from last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Average Uptime</p>
              <p className="text-2xl font-semibold text-text-primary">{averageUptime}%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">0.3% increase</span>
            <span className="text-text-secondary ml-1">from last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Lead Captures</p>
              <p className="text-2xl font-semibold text-text-primary">{leadCaptures}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">28% increase</span>
            <span className="text-text-secondary ml-1">from last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Active Sites</p>
              <p className="text-2xl font-semibold text-text-primary">{activeSites}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <Globe className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <span className="text-text-secondary">Monitoring enabled</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Error Trends */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-text-primary">Error Trends</h3>
            <select className="text-sm border border-gray-200 rounded-md px-3 py-1">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={errorTrends}>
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
                <Line 
                  type="monotone" 
                  dataKey="errors" 
                  stroke="#ff6b35" 
                  strokeWidth={2}
                  dot={{ fill: '#ff6b35', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Error Types */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-text-primary">Error Types</h3>
            <span className="text-sm text-text-secondary">This week</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={errorsByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="type" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="count" fill="#ff6b35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {errorEvents.slice(0, 5).map((event) => {
            const website = websites.find(w => w.websiteId === event.websiteId)
            return (
              <div key={event.eventId} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    event.errorType === '404' ? 'bg-yellow-400' :
                    event.errorType === '500' ? 'bg-red-400' : 'bg-orange-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {event.errorType} Error on {website?.domain}
                    </p>
                    <p className="text-sm text-text-secondary">{event.url}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-secondary">
                    {event.timestamp.toLocaleTimeString()}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {event.timestamp.toLocaleDateString()}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard