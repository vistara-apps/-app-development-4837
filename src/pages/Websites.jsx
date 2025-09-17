import React, { useState } from 'react'
import { Plus, Globe, Settings, Activity, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AddWebsiteModal from '../components/AddWebsiteModal'

const Websites = () => {
  const { websites, updateWebsite } = useApp()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const toggleMonitoring = (websiteId, currentStatus) => {
    updateWebsite(websiteId, { monitoringEnabled: !currentStatus })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Websites</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your monitored websites and their configurations
          </p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="btn-primary flex items-center mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Website
        </button>
      </div>

      {/* Websites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {websites.map((website) => (
          <div key={website.websiteId} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Globe className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">{website.domain}</h3>
                  <p className="text-sm text-text-secondary">
                    {website.customizationSettings.logo}
                  </p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <Settings className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Monitoring</span>
                <button
                  onClick={() => toggleMonitoring(website.websiteId, website.monitoringEnabled)}
                  className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                    website.monitoringEnabled 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {website.monitoringEnabled ? (
                    <>
                      <Activity className="h-3 w-3" />
                      <span>Active</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-3 w-3" />
                      <span>Inactive</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Template</span>
                <span className="text-sm font-medium text-text-primary capitalize">
                  {website.customizationSettings.template}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Brand Color</span>
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-4 h-4 rounded-full border border-gray-200"
                    style={{ backgroundColor: website.customizationSettings.brandColor }}
                  />
                  <span className="text-sm font-mono text-text-primary">
                    {website.customizationSettings.brandColor}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>Added {website.createdAt.toLocaleDateString()}</span>
                  <span>Updated {website.updatedAt.toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add Website Card */}
        <div 
          onClick={() => setIsAddModalOpen(true)}
          className="card border-2 border-dashed border-gray-300 hover:border-accent hover:bg-accent/5 cursor-pointer transition-colors flex items-center justify-center min-h-[200px]"
        >
          <div className="text-center">
            <Plus className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600">Add New Website</p>
            <p className="text-xs text-gray-500 mt-1">Start monitoring a new domain</p>
          </div>
        </div>
      </div>

      {/* Add Website Modal */}
      <AddWebsiteModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  )
}

export default Websites