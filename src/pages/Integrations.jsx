import React, { useState } from 'react'
import { 
  Plus, 
  Settings, 
  CheckCircle, 
  AlertCircle,
  Slack,
  Mail,
  Webhook,
  MessageSquare
} from 'lucide-react'

const Integrations = () => {
  const [integrations] = useState([
    {
      id: '1',
      name: 'Slack',
      description: 'Get instant notifications in your Slack channels',
      icon: Slack,
      connected: true,
      config: {
        channel: '#alerts',
        webhook: 'https://hooks.slack.com/services/...'
      }
    },
    {
      id: '2',
      name: 'Email Notifications',
      description: 'Receive email alerts for critical errors',
      icon: Mail,
      connected: true,
      config: {
        emails: ['admin@example.com', 'dev@example.com'],
        frequency: 'immediate'
      }
    },
    {
      id: '3',
      name: 'Microsoft Teams',
      description: 'Send alerts to Microsoft Teams channels',
      icon: MessageSquare,
      connected: false,
      config: null
    },
    {
      id: '4',
      name: 'Webhook',
      description: 'Custom webhook for integrating with your tools',
      icon: Webhook,
      connected: false,
      config: null
    }
  ])

  const [notificationSettings, setNotificationSettings] = useState({
    errorThreshold: 5,
    uptimeThreshold: 95,
    leadCapture: true,
    dailySummary: true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Integrations</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Connect StreamGuard with your existing tools and workflows
          </p>
        </div>
        <button className="btn-primary flex items-center mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Add Integration
        </button>
      </div>

      {/* Available Integrations */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Available Integrations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {integrations.map((integration) => (
            <div key={integration.id} className="border border-gray-200 rounded-lg p-4 hover:border-accent/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <integration.icon className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{integration.name}</h4>
                    <p className="text-sm text-text-secondary mt-1">{integration.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {integration.connected ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <button className="text-gray-400 hover:text-gray-600">
                        <Settings className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <button className="btn-primary text-sm px-3 py-1">
                      Connect
                    </button>
                  )}
                </div>
              </div>
              
              {integration.connected && integration.config && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm text-text-secondary">
                    {integration.name === 'Slack' && (
                      <div className="space-y-1">
                        <p><strong>Channel:</strong> {integration.config.channel}</p>
                        <p><strong>Status:</strong> Active</p>
                      </div>
                    )}
                    {integration.name === 'Email Notifications' && (
                      <div className="space-y-1">
                        <p><strong>Recipients:</strong> {integration.config.emails.length} emails</p>
                        <p><strong>Frequency:</strong> {integration.config.frequency}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Notification Settings</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Error Threshold
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  value={notificationSettings.errorThreshold}
                  onChange={(e) => setNotificationSettings(prev => ({
                    ...prev,
                    errorThreshold: parseInt(e.target.value)
                  }))}
                  className="form-input w-20"
                  min="1"
                  max="100"
                />
                <span className="text-sm text-text-secondary">
                  errors per hour before alerting
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Uptime Threshold
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  value={notificationSettings.uptimeThreshold}
                  onChange={(e) => setNotificationSettings(prev => ({
                    ...prev,
                    uptimeThreshold: parseInt(e.target.value)
                  }))}
                  className="form-input w-20"
                  min="50"
                  max="100"
                />
                <span className="text-sm text-text-secondary">
                  % uptime before alerting
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-text-primary">Lead Capture Notifications</p>
                <p className="text-sm text-text-secondary">Get notified when someone fills out a lead form</p>
              </div>
              <button 
                onClick={() => setNotificationSettings(prev => ({
                  ...prev,
                  leadCapture: !prev.leadCapture
                }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notificationSettings.leadCapture ? 'bg-accent' : 'bg-gray-200'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notificationSettings.leadCapture ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-text-primary">Daily Summary</p>
                <p className="text-sm text-text-secondary">Receive a daily report of website health and metrics</p>
              </div>
              <button 
                onClick={() => setNotificationSettings(prev => ({
                  ...prev,
                  dailySummary: !prev.dailySummary
                }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notificationSettings.dailySummary ? 'bg-accent' : 'bg-gray-200'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notificationSettings.dailySummary ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Integration History */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <div>
              <p className="text-sm font-medium text-text-primary">
                Slack notification sent successfully
              </p>
              <p className="text-xs text-text-secondary">
                5 minutes ago • 404 error detected on streamflix.example.com
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <div>
              <p className="text-sm font-medium text-text-primary">
                Email alert delivered
              </p>
              <p className="text-xs text-text-secondary">
                2 hours ago • Daily summary report sent to 2 recipients
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <div>
              <p className="text-sm font-medium text-text-primary">
                Webhook delivery failed
              </p>
              <p className="text-xs text-text-secondary">
                1 day ago • Connection timeout to https://api.example.com/webhook
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Integrations