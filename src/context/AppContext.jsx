import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user] = useState({
    userId: '1',
    email: 'demo@streamguard.com',
    planType: 'Pro',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  })

  const [websites, setWebsites] = useState([
    {
      websiteId: '1',
      userId: '1',
      domain: 'streamflix.example.com',
      customizationSettings: {
        brandColor: '#ff6b35',
        logo: 'StreamFlix',
        template: 'modern'
      },
      monitoringEnabled: true,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date()
    },
    {
      websiteId: '2',
      userId: '1',
      domain: 'mediahub.example.com',
      customizationSettings: {
        brandColor: '#2563eb',
        logo: 'MediaHub',
        template: 'classic'
      },
      monitoringEnabled: true,
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date()
    }
  ])

  const [errorEvents] = useState([
    {
      eventId: '1',
      websiteId: '1',
      timestamp: new Date('2024-12-20T10:30:00'),
      errorType: '404',
      url: '/movies/not-found',
      userAgent: 'Mozilla/5.0...',
      ipAddress: '192.168.1.1',
      statusCode: 404
    },
    {
      eventId: '2',
      websiteId: '1',
      timestamp: new Date('2024-12-20T11:15:00'),
      errorType: '500',
      url: '/api/stream',
      userAgent: 'Mozilla/5.0...',
      ipAddress: '192.168.1.2',
      statusCode: 500
    },
    {
      eventId: '3',
      websiteId: '2',
      timestamp: new Date('2024-12-20T12:00:00'),
      errorType: '404',
      url: '/content/missing',
      userAgent: 'Mozilla/5.0...',
      ipAddress: '192.168.1.3',
      statusCode: 404
    }
  ])

  const [downtimeConfigs, setDowntimeConfigs] = useState([
    {
      configId: '1',
      websiteId: '1',
      templateType: 'modern',
      customHtml: '',
      css: '',
      leadCaptureForm: true,
      sponsoredContent: false,
      abTestVariations: []
    }
  ])

  const addWebsite = (website) => {
    const newWebsite = {
      ...website,
      websiteId: Date.now().toString(),
      userId: user.userId,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setWebsites(prev => [...prev, newWebsite])
  }

  const updateWebsite = (websiteId, updates) => {
    setWebsites(prev => prev.map(site => 
      site.websiteId === websiteId 
        ? { ...site, ...updates, updatedAt: new Date() }
        : site
    ))
  }

  const addDowntimeConfig = (config) => {
    const newConfig = {
      ...config,
      configId: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setDowntimeConfigs(prev => [...prev, newConfig])
  }

  const value = {
    user,
    websites,
    errorEvents,
    downtimeConfigs,
    addWebsite,
    updateWebsite,
    addDowntimeConfig
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}