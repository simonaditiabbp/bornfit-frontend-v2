import api from './api'

export const bookingService = {
  // Get my bookings
  getMyBookings: (params = {}) => api.get('/bookings', { params }),

  // Book PT session
  bookPT: (bookingData) => api.post('/bookings/pt', bookingData),

  // Book class
  bookClass: (bookingData) => api.post('/bookings/class', bookingData),

  // Cancel booking
  cancelBooking: (bookingId) => api.delete(`/bookings/${bookingId}`),
}

export const trainerService = {
  // Get all trainers
  getTrainers: () => api.get('/pt/trainers'),
  
  // Get trainer by ID (if endpoint exists)
  getTrainerById: (trainerId) => api.get(`/pt/trainers/${trainerId}`),
}
