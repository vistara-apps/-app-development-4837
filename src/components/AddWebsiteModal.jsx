import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const AddWebsiteModal = ({ isOpen, onClose }) => {
  const { addWebsite } = useApp()
  const [formData, setFormData] = useState({
    domain: '',
    logo: '',
    brandColor: '#ff6b35',
    template: 'modern'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.domain.trim()) return

    addWebsite({
      domain: formData.domain.trim(),
      customizationSettings: {
        brandColor: formData.brandColor,
        logo: formData.logo.trim() || formData.domain.split('.')[0],
        template: formData.template
      },
      monitoringEnabled: true
    })

    setFormData({
      domain: '',
      logo: '',
      brandColor: '#ff6b35',
      template: 'modern'
    })
    onClose()
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={onClose} />
        <div className="relative bg-surface rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-text-primary">Add New Website</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Domain *
              </label>
              <input
                type="text"
                name="domain"
                value={formData.domain}
                onChange={handleInputChange}
                placeholder="example.com"
                className="form-input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Brand Name
              </label>
              <input
                type="text"
                name="logo"
                value={formData.logo}
                onChange={handleInputChange}
                placeholder="Your Brand"
                className="form-input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Brand Color
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  name="brandColor"
                  value={formData.brandColor}
                  onChange={handleInputChange}
                  className="h-10 w-16 rounded-md border border-gray-200"
                />
                <input
                  type="text"
                  name="brandColor"
                  value={formData.brandColor}
                  onChange={handleInputChange}
                  className="form-input font-mono"
                  placeholder="#ff6b35"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Template
              </label>
              <select
                name="template"
                value={formData.template}
                onChange={handleInputChange}
                className="form-input"
              >
                <option value="modern">Modern</option>
                <option value="classic">Classic</option>
                <option value="minimal">Minimal</option>
                <option value="gaming">Gaming</option>
              </select>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                Add Website
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddWebsiteModal