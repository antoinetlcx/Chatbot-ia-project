import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Intercepteur pour gérer les erreurs d'authentification
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: async (data: any) => {
    const response = await api.post('/auth/register', data)
    return response.data
  },
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },
  getProfile: async () => {
    const response = await api.get('/auth/profile')
    return response.data
  },
  updateProfile: async (data: any) => {
    const response = await api.put('/auth/profile', data)
    return response.data
  },
}

// Properties API
export const propertiesAPI = {
  create: async (data: any) => {
    const response = await api.post('/properties', data)
    return response.data
  },
  getAll: async () => {
    const response = await api.get('/properties')
    return response.data
  },
  getById: async (id: string) => {
    const response = await api.get(`/properties/${id}`)
    return response.data
  },
  getByUniqueId: async (uniqueId: string) => {
    const response = await api.get(`/properties/public/${uniqueId}`)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/properties/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/properties/${id}`)
    return response.data
  },
  regenerateQRCode: async (id: string) => {
    const response = await api.post(`/properties/${id}/qrcode`)
    return response.data
  },
}

// Knowledge API
export const knowledgeAPI = {
  create: async (data: FormData) => {
    const response = await api.post('/knowledge', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },
  getByProperty: async (propertyId: string) => {
    const response = await api.get(`/knowledge/property/${propertyId}`)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/knowledge/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/knowledge/${id}`)
    return response.data
  },
}

// Chat API
export const chatAPI = {
  startConversation: async (data: any) => {
    const response = await api.post('/chat/start', data)
    return response.data
  },
  sendMessage: async (data: any) => {
    const response = await api.post('/chat/message', data)
    return response.data
  },
  getConversation: async (sessionId: string) => {
    const response = await api.get(`/chat/${sessionId}`)
    return response.data
  },
  translate: async (text: string, targetLanguage: string) => {
    const response = await api.post('/chat/translate', { text, targetLanguage })
    return response.data
  },
}

// Services API
export const servicesAPI = {
  create: async (data: any) => {
    const response = await api.post('/services', data)
    return response.data
  },
  getByProperty: async (propertyId: string) => {
    const response = await api.get(`/services/property/${propertyId}`)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/services/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/services/${id}`)
    return response.data
  },
  book: async (data: any) => {
    const response = await api.post('/services/book', data)
    return response.data
  },
  getBookings: async (propertyId: string) => {
    const response = await api.get(`/services/bookings/property/${propertyId}`)
    return response.data
  },
  updateBookingStatus: async (id: string, status: string) => {
    const response = await api.put(`/services/bookings/${id}/status`, { status })
    return response.data
  },
}

// Issues API
export const issuesAPI = {
  report: async (data: FormData) => {
    const response = await api.post('/issues', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },
  getByProperty: async (propertyId: string) => {
    const response = await api.get(`/issues/property/${propertyId}`)
    return response.data
  },
  updateStatus: async (id: string, status: string, note?: string) => {
    const response = await api.put(`/issues/${id}/status`, { status, note })
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/issues/${id}`)
    return response.data
  },
}

// Analytics API
export const analyticsAPI = {
  getPropertyAnalytics: async (propertyId: string) => {
    const response = await api.get(`/analytics/property/${propertyId}`)
    return response.data
  },
  getDashboardStats: async () => {
    const response = await api.get('/analytics/dashboard')
    return response.data
  },
}
