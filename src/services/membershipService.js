import api from './api'

export const membershipService = {
  // Get all memberships with filters
  async getMemberships(params = {}) {
    const queryParams = new URLSearchParams(params)
    const { data } = await api.get(`/memberships?${queryParams}`)
    return data
  },

  // Get membership by ID
  async getMembershipById(id) {
    const { data } = await api.get(`/memberships/${id}`)
    return data
  },

  // Create new membership
  async createMembership(membershipData) {
    const { data } = await api.post('/memberships', membershipData)
    return data
  },

  // Update membership
  async updateMembership(id, membershipData) {
    const { data } = await api.put(`/memberships/${id}`, membershipData)
    return data
  },

  // Delete membership
  async deleteMembership(id) {
    const { data } = await api.delete(`/memberships/${id}`)
    return data
  },

  // Get membership tiers
  async getTiers() {
    const { data } = await api.get('/memberships/tiers')
    return data
  },

  // Create tier
  async createTier(tierData) {
    const { data } = await api.post('/memberships/tiers', tierData)
    return data
  },

  // Update tier
  async updateTier(id, tierData) {
    const { data } = await api.put(`/memberships/tiers/${id}`, tierData)
    return data
  },

  // Delete tier
  async deleteTier(id) {
    const { data } = await api.delete(`/memberships/tiers/${id}`)
    return data
  },

  // Get membership plans
  async getPlans() {
    const { data } = await api.get('/memberships/plans')
    return data
  },

  // Create plan
  async createPlan(planData) {
    const { data } = await api.post('/memberships/plans', planData)
    return data
  },

  // Update plan
  async updatePlan(id, planData) {
    const { data } = await api.put(`/memberships/plans/${id}`, planData)
    return data
  },

  // Delete plan
  async deletePlan(id) {
    const { data } = await api.delete(`/memberships/plans/${id}`)
    return data
  },

  // Freeze membership
  async freezeMembership(id, freezeData) {
    const { data } = await api.post(`/memberships/${id}/freeze`, freezeData)
    return data
  },

  // Unfreeze membership
  async unfreezeMembership(id) {
    const { data } = await api.post(`/memberships/${id}/unfreeze`)
    return data
  },

  // Transfer membership
  async transferMembership(id, transferData) {
    const { data } = await api.post(`/memberships/${id}/transfer`, transferData)
    return data
  },
}
