import React, { useState } from 'react'
import { FileX, Eye, Edit, Plus, Palette, Code, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'

const DowntimePages = () => {
  const { websites, downtimeConfigs } = useApp()
  const [selectedWebsite, setSelectedWebsite] = useState(websites[0]?.websiteId || '')
  const [activeTab, setActiveTab] = useState('design')

  const selectedSite = websites.find(w => w.websiteId === selectedWebsite)
  const config = downtimeConfigs.find(c => c.websiteId === selectedWebsite) || {
    templateType: 'modern',
    leadCaptureForm: false,
    sponsoredContent: false
  }

  const templates = [
    { id: 'modern', name: 'Modern', preview: 'Clean and minimal design' },
    { id: 'classic', name: 'Classic', preview: 'Traditional corporate style' },
    { id: 'gaming', name: 'Gaming', preview: 'Gaming and entertainment focused' },
    { id: 'minimal', name: 'Minimal', preview: 'Ultra-simple design' }
  ]

  const tabs = [
    { id: 'design', name: 'Design', icon: Palette },
    { id: 'content', name: 'Content', icon: Edit },
    { id: 'features', name: 'Features', icon: Settings },
    { id: 'code', name: 'Custom Code', icon: Code }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Downtime Pages</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Customize branded error and maintenance pages
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <button className="btn-secondary flex items-center">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </button>
          <button className="btn-primary flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Create Page
          </button>
        </div>
      </div>

      {/* Website Selector */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-text-primary">Select Website</h3>
          <select 
            value={selectedWebsite} 
            onChange={(e) => setSelectedWebsite(e.target.value)}
            className="form-input max-w-xs"
          >
            {websites.map(site => (
              <option key={site.websiteId} value={site.websiteId}>
                {site.domain}
              </option>
            ))}
          </select>
        </div>
        {selectedSite && (
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: selectedSite.customizationSettings.brandColor }}
              />
              <span className="font-medium">{selectedSite.customizationSettings.logo}</span>
              <span className="text-text-secondary">•</span>
              <span className="text-text-secondary">{selectedSite.domain}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="border-b border-gray-200 mb-4">
              <nav className="flex space-x-2" aria-label="Tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-accent text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="h-4 w-4 mr-1" />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'design' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Template
                  </label>
                  <div className="space-y-2">
                    {templates.map(template => (
                      <div 
                        key={template.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          config.templateType === template.id
                            ? 'border-accent bg-accent/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-text-primary">{template.name}</p>
                            <p className="text-sm text-text-secondary">{template.preview}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 ${
                            config.templateType === template.id
                              ? 'border-accent bg-accent'
                              : 'border-gray-300'
                          }`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Brand Colors
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={selectedSite?.customizationSettings.brandColor}
                      className="h-10 w-16 rounded-md border border-gray-200"
                    />
                    <input
                      type="text"
                      value={selectedSite?.customizationSettings.brandColor}
                      className="form-input font-mono"
                      placeholder="#ff6b35"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Page Title
                  </label>
                  <input
                    type="text"
                    placeholder="Oops! Page not found"
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="The page you're looking for doesn't exist. Here are some alternatives..."
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Call to Action
                  </label>
                  <input
                    type="text"
                    placeholder="Go to Homepage"
                    className="form-input"
                  />
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">Lead Capture Form</p>
                    <p className="text-sm text-text-secondary">Collect emails from visitors</p>
                  </div>
                  <button 
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      config.leadCaptureForm ? 'bg-accent' : 'bg-gray-200'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      config.leadCaptureForm ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">Sponsored Content</p>
                    <p className="text-sm text-text-secondary">Show ads or promotions</p>
                  </div>
                  <button 
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      config.sponsoredContent ? 'bg-accent' : 'bg-gray-200'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      config.sponsoredContent ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">Content Suggestions</p>
                    <p className="text-sm text-text-secondary">Show related content</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-accent">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">Search Box</p>
                    <p className="text-sm text-text-secondary">Help users find content</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-accent">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Custom CSS
                  </label>
                  <textarea
                    rows={6}
                    placeholder="/* Custom styles */
.error-page {
  /* Your CSS here */
}"
                    className="form-input font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Custom JavaScript
                  </label>
                  <textarea
                    rows={6}
                    placeholder="// Custom functionality
document.addEventListener('DOMContentLoaded', function() {
  // Your code here
});"
                    className="form-input font-mono text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-text-primary">Live Preview</h3>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm bg-gray-100 rounded-md">404</button>
                <button className="px-3 py-1 text-sm text-gray-600 rounded-md">500</button>
                <button className="px-3 py-1 text-sm text-gray-600 rounded-md">503</button>
              </div>
            </div>

            {/* Mock Preview */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-8 text-center min-h-[400px] flex items-center justify-center">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileX className="h-8 w-8 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold text-text-primary mb-2">Oops! Page not found</h1>
                  <p className="text-text-secondary mb-6">
                    The page you're looking for doesn't exist. Here are some alternatives to help you find what you need.
                  </p>
                  
                  {config.leadCaptureForm && (
                    <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                      <p className="text-sm font-medium text-text-primary mb-2">
                        Get notified when we add new content
                      </p>
                      <div className="flex space-x-2">
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="form-input flex-1"
                        />
                        <button className="btn-primary">Subscribe</button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <button 
                      className="btn-primary"
                      style={{ backgroundColor: selectedSite?.customizationSettings.brandColor }}
                    >
                      Go to Homepage
                    </button>
                    <button className="btn-secondary">Search Content</button>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-sm text-text-secondary">
                      Powered by {selectedSite?.customizationSettings.logo || 'StreamGuard'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DowntimePages