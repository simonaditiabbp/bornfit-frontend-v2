import api from './api'

export const orderService = {
  // Get all orders
  getOrders: (params = {}) => api.get('/orders', { params }),

  // Get order by ID
  getOrderById: (orderId) => api.get(`/orders/${orderId}`),

  // Create new order (checkout)
  createOrder: (orderData) => api.post('/orders', orderData),

  // Process payment for order
  processPayment: (orderId, paymentData) => api.put(`/orders/${orderId}/pay`, paymentData),
}

export const productService = {
  // Get all products
  getProducts: (params = {}) => api.get('/products', { params }),

  // Get product by ID
  getProductById: (productId) => api.get(`/products/${productId}`),

  // Create product (admin)
  createProduct: (productData) => api.post('/products', productData),

  // Update product (admin)
  updateProduct: (productId, productData) => api.put(`/products/${productId}`, productData),

  // Delete product (admin)
  deleteProduct: (productId) => api.delete(`/products/${productId}`),

  // Get low stock products
  getLowStock: () => api.get('/products/low-stock'),

  // Update product stock
  updateStock: (productId, stockData) => api.patch(`/products/${productId}/stock`, stockData),

  // Get product categories
  getCategories: () => api.get('/products/categories'),

  // Create category
  createCategory: (categoryData) => api.post('/products/categories', categoryData),

  // Update category
  updateCategory: (categoryId, categoryData) => api.put(`/products/categories/${categoryId}`, categoryData),

  // Delete category
  deleteCategory: (categoryId) => api.delete(`/products/categories/${categoryId}`),
}

export const paymentMethodService = {
  // Get all payment methods
  getAll: () => api.get('/payment-methods'),

  // Get payment method by ID
  getById: (id) => api.get(`/payment-methods/${id}`),

  // Create payment method
  create: (data) => api.post('/payment-methods', data),

  // Update payment method
  update: (id, data) => api.put(`/payment-methods/${id}`, data),

  // Delete payment method
  delete: (id) => api.delete(`/payment-methods/${id}`),
}
