import api from './api'

export const ptService = {
  // Get PT schedule
  async getSchedule(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/pt/schedule?${queryParams}`)
    return data
  },

  // Get all PT packages
  async getPackages() {
    const { data } = await api.get('/pt/packages')
    return data
  },

  // Get PT trainers
  async getTrainers() {
    const { data } = await api.get('/pt/trainers')
    return data
  },

  // Book PT session
  async bookSession(sessionData) {
    const { data } = await api.post('/bookings/pt', sessionData)
    return data
  },

  // Cancel PT booking
  async cancelBooking(bookingId) {
    const { data } = await api.delete(`/bookings/pt/${bookingId}`)
    return data
  },

  // Get my PT bookings
  async getMyBookings() {
    const { data } = await api.get('/bookings/pt/my')
    return data
  },

  // Create PT schedule
  async createSchedule(scheduleData) {
    const { data } = await api.post('/pt/schedule', scheduleData)
    return data
  },

  // Update PT schedule
  async updateSchedule(id, scheduleData) {
    const { data } = await api.put(`/pt/schedule/${id}`, scheduleData)
    return data
  },

  // Delete PT schedule
  async deleteSchedule(id) {
    const { data } = await api.delete(`/pt/schedule/${id}`)
    return data
  },
}
