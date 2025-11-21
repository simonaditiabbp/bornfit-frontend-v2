import api from './api'

export const classService = {
  // Get class schedule
  async getSchedule(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/classes/schedule?${queryParams}`)
    return data
  },

  // Get all classes
  async getClasses(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/classes?${queryParams}`)
    return data
  },

  // Get class by ID
  async getClassById(id) {
    const { data } = await api.get(`/classes/${id}`)
    return data
  },

  // Create class
  async createClass(classData) {
    const { data } = await api.post('/classes', classData)
    return data
  },

  // Update class
  async updateClass(id, classData) {
    const { data } = await api.put(`/classes/${id}`, classData)
    return data
  },

  // Delete class
  async deleteClass(id) {
    const { data } = await api.delete(`/classes/${id}`)
    return data
  },

  // Book class
  async bookClass(classId) {
    const { data } = await api.post(`/bookings/class/${classId}`)
    return data
  },

  // Cancel booking
  async cancelBooking(bookingId) {
    const { data } = await api.delete(`/bookings/${bookingId}`)
    return data
  },

  // Get my bookings
  async getMyBookings() {
    const { data } = await api.get('/bookings/my')
    return data
  },
}
