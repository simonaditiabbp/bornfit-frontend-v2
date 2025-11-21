import { createContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import toast from 'react-hot-toast'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const navigate = useNavigate()

  const login = async (email, password) => {
    console.log('🚀 Login function called')
    try {
      const response = await authService.login(email, password)
      console.log('📦 Login response received:', response)
      
      if (!response || !response.data) {
        throw new Error('Invalid response format')
      }
      
      const { token, refreshToken, user } = response.data
      
      if (!token || !user) {
        throw new Error('Missing token or user data')
      }
      
      localStorage.setItem('token', token)
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken)
      }
      localStorage.setItem('user', JSON.stringify(user))
      
      setUser(user)
      toast.success('Login berhasil!')
      console.log('✅ Navigating to dashboard...')
      navigate('/dashboard')
      
      return response
    } catch (error) {
      console.error('❌ Login failed:', error)
      const message = error.response?.data?.message || error.message || 'Login gagal. Pastikan backend sedang berjalan.'
      toast.error(message)
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const response = await authService.register(userData)
      
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('refreshToken', response.data.refreshToken)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      
      setUser(response.data.user)
      toast.success('Registrasi berhasil!')
      navigate('/dashboard')
      
      return response
    } catch (error) {
      const message = error.response?.data?.message || 'Registrasi gagal'
      toast.error(message)
      throw error
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    toast.success('Logout berhasil!')
    navigate('/login')
  }

  const updateUser = (newUserData) => {
    const updatedUser = { ...user, ...newUserData }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isStaff: user?.role === 'admin' || user?.role === 'staff',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
