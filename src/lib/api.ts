import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (replaces cacheTime in newer versions)
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
})

export const apiClient = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5500',
  headers: {
    'Content-Type': 'application/json',
  },
}

// API utility functions
export const api = {
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${apiClient.baseURL}${endpoint}`, {
      headers: {
        ...apiClient.headers,
        Authorization: `Bearer ${getToken()}`,
      },
    })
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    return response.json()
  },

  async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${apiClient.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        ...apiClient.headers,
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    return response.json()
  },

  async put<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${apiClient.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: {
        ...apiClient.headers,
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    return response.json()
  },

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${apiClient.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        ...apiClient.headers,
        Authorization: `Bearer ${getToken()}`,
      },
    })
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    return response.json()
  },
}

// Token management
function getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth-token')
  }
  return null
}

export function setToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth-token', token)
  }
}

export function removeToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth-token')
  }
} 