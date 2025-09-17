import React, { useState } from 'react'
import { 
  User, 
  CreditCard, 
  Shield, 
  Bell,
  Key,
  Download,
  Trash2,
  Crown
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const Settings = () => {
  const { user } = useApp()
  const [activeTab, setActiveTab] = useState('account')

  const tabs = [
    { id: 'account', name: 'Account', icon: User },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'api', name: 'API Keys', icon: Key }
  ]

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['Basic branded downtime pages', 'Limited analytics', 'Community support']
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'per month',
      features: ['Advanced analytics', 'Custom branding', 'Lead capture forms', '1 integration', 'Email support'],
      current: true
    },
    {
      name: 'Business',
      price: '$99',
      period: 'per month',
      features: ['All Pro features', 'A/B testing', 'Advanced integrations', 'Priority support', 'Sponsored content'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      features: ['Custom features', 'White-labeling', 'Dedicated support', 'SLA guarantee']
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:space-x-6">
        {/* Sidebar */}
        <div className="lg:w-64 mb-6 lg:mb-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                }`}
              >
                <tab.icon className="mr-3 h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'account' && (
            <div className="card">
              <h3 className="text-lg font-medium text-text-primary mb-4">Account Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={user.email}
                      className="form-input"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Current Plan
                    </label>
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent/10 text-accent">
                        <Crown className="w-4 h-4 mr-1" />
                        {user.planType}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Member Since
                    </label>
                    <input
                      type="text"
                      value={user.createdAt.toLocaleDateString()}
                      className="form-input"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Last Updated
                    </label>
                    <input
                      type="text"
                      value={user.updatedAt.toLocaleDateString()}
                      className="form-input"
                      readOnly
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-medium text-text-primary mb-3">Danger Zone</h4>
                  <div className="space-y-3">
                    <button className="flex items-center text-sm text-red-600 hover:text-red-700">
                      <Download className="h-4 w-4 mr-2" />
                      Export Account Data
                    </button>
                    <button className="flex items-center text-sm text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-medium text-text-primary mb-4">Current Plan</h3>
                <div className="flex items-center justify-between p-4 bg-accent/5 rounded-lg border border-accent/20">
                  <div>
                    <p className="font-medium text-text-primary">Pro Plan</p>
                    <p className="text-sm text-text-secondary">$29/month • Next billing: Jan 15, 2025</p>
                  </div>
                  <button className="btn-secondary">Manage</button>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-medium text-text-primary mb-4">Available Plans</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {plans.map((plan) => (
                    <div 
                      key={plan.name}
                      className={`border rounded-lg p-4 relative ${
                        plan.current 
                          ? 'border-accent bg-accent/5' 
                          : plan.popular 
                          ? 'border-accent' 
                          : 'border-gray-200'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                          <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                            Popular
                          </span>
                        </div>
                      )}
                      {plan.current && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                            Current
                          </span>
                        </div>
                      )}
                      <div className="text-center mb-4">
                        <h4 className="font-medium text-text-primary">{plan.name}</h4>
                        <div className="mt-2">
                          <span className="text-2xl font-bold text-text-primary">{plan.price}</span>
                          <span className="text-sm text-text-secondary">/{plan.period}</span>
                        </div>
                      </div>
                      <ul className="space-y-2 text-sm text-text-secondary mb-4">
                        {plan.features.map((feature, index) => (
                          <li key={index}>• {feature}</li>
                        ))}
                      </ul>
                      <button 
                        className={`w-full py-2 rounded-md text-sm font-medium transition-colors ${
                          plan.current
                            ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                            : 'btn-primary'
                        }`}
                        disabled={plan.current}
                      >
                        {plan.current ? 'Current Plan' : 'Upgrade'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <h3 className="text-lg font-medium text-text-primary mb-4">Security Settings</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-text-primary mb-3">Password</h4>
                  <div className="space-y-3">
                    <input
                      type="password"
                      placeholder="Current password"
                      className="form-input"
                    />
                    <input
                      type="password"
                      placeholder="New password"
                      className="form-input"
                    />
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      className="form-input"
                    />
                    <button className="btn-primary">Update Password</button>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-text-primary mb-3">Two-Factor Authentication</h4>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <button className="btn-secondary">Enable 2FA</button>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-text-primary mb-3">Active Sessions</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-text-primary">Current Session</p>
                        <p className="text-xs text-text-secondary">Chrome on macOS • 192.168.1.1</p>
                      </div>
                      <span className="text-xs text-green-600 font-medium">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-medium text-text-primary mb-4">Notification Preferences</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-text-primary mb-3">Email Notifications</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">Error Alerts</p>
                        <p className="text-sm text-text-secondary">Get notified when errors occur</p>
                      </div>
                      <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-accent">
                        <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">Daily Reports</p>
                        <p className="text-sm text-text-secondary">Daily summary of website health</p>
                      </div>
                      <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-accent">
                        <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">Marketing Emails</p>
                        <p className="text-sm text-text-secondary">Product updates and tips</p>
                      </div>
                      <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200">
                        <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="card">
              <h3 className="text-lg font-medium text-text-primary mb-4">API Keys</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-text-primary">Production API Key</p>
                    <p className="text-sm text-text-secondary font-mono">sg_prod_****************************</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="btn-secondary text-sm">Regenerate</button>
                    <button className="btn-secondary text-sm">Copy</button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-text-primary">Test API Key</p>
                    <p className="text-sm text-text-secondary font-mono">sg_test_****************************</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="btn-secondary text-sm">Regenerate</button>
                    <button className="btn-secondary text-sm">Copy</button>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button className="btn-primary flex items-center">
                    <Plus className="h-4 w-4 mr-2" />
                    Generate New API Key
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings