import api from './api'

export const authService = {
  // Login
  async login(email, password) {
    console.log('🔐 Attempting login with:', { email })
    try {
      const { data } = await api.post('/auth/login', { email, password })
      console.log('✅ Login response:', data)
      return data
    } catch (error) {
      console.error('❌ Login error:', error.response?.data || error.message)
      throw error
    }
  },

  // Register
  async register(userData) {
    const { data } = await api.post('/auth/register', userData)
    return data
  },

  // Get profile
  async getProfile() {
    const { data } = await api.get('/auth/profile')
    return data
  },

  // Change password
  async changePassword(oldPassword, newPassword) {
    const { data } = await api.post('/auth/change-password', {
      oldPassword,
      newPassword,
    })
    return data
  },

  // Refresh token
  async refreshToken(refreshToken) {
    const { data } = await api.post('/auth/refresh', { refreshToken })
    return data
  },

  // Logout
  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  },
}
