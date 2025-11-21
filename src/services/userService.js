import api from './api'

export const userService = {
  // Get all users
  async getUsers(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/users?${queryParams}`)
    return data
  },

  // Get user by ID
  async getUserById(id) {
    const { data } = await api.get(`/users/${id}`)
    return data
  },

  // Create user
  async createUser(userData) {
    const { data } = await api.post('/users', userData)
    return data
  },

  // Update user
  async updateUser(id, userData) {
    const { data } = await api.put(`/users/${id}`, userData)
    return data
  },

  // Delete user
  async deleteUser(id) {
    const { data } = await api.delete(`/users/${id}`)
    return data
  },

  // Update profile
  async updateProfile(profileData) {
    const { data } = await api.put('/users/profile', profileData)
    return data
  },

  // Upload profile picture
  async uploadProfilePicture(file) {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await api.post('/users/profile/picture', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },
}
