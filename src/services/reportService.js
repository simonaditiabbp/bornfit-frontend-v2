import api from './api'

export const reportService = {
  // Get dashboard stats
  async getDashboardStats() {
    const { data } = await api.get('/reports/dashboard')
    return data
  },

  // Get analytics data
  async getAnalytics(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/reports/analytics?${queryParams}`)
    return data
  },

  // Get revenue report
  async getRevenueReport(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/reports/revenue?${queryParams}`)
    return data
  },

  // Get membership report
  async getMembershipReport(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/reports/memberships?${queryParams}`)
    return data
  },

  // Get check-in report
  async getCheckinReport(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/reports/checkins?${queryParams}`)
    return data
  },

  // Export report
  async exportReport(type, params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/reports/export/${type}?${queryParams}`, {
      responseType: 'blob',
    })
    return data
  },
}
