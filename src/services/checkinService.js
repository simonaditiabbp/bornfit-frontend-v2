import api from './api'

export const checkinService = {
  // Check-in member
  async checkIn(barcode) {
    const { data } = await api.post('/checkins', { barcode })
    return data
  },

  // Check-out member
  async checkOut(checkinId) {
    const { data } = await api.put(`/checkins/${checkinId}/checkout`)
    return data
  },

  // Get today's check-ins
  async getTodayCheckins() {
    const { data } = await api.get('/checkins/today')
    return data
  },

  // Get check-in history
  async getHistory(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/checkins/history?${queryParams}`)
    return data
  },

  // Get member check-in stats
  async getMemberStats(userId) {
    const { data } = await api.get(`/checkins/stats/${userId}`)
    return data
  },
}
