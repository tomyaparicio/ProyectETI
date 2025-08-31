import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiService } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  // Estado
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const currentUser = computed(() => user.value)

  // Acciones
  const login = async (credentials) => {
    loading.value = true
    error.value = null
    
    try {
      // Simulamos login (en un caso real, esto sería una llamada a la API)
      const response = await apiService.login(credentials)
      
      if (response.success) {
        user.value = response.user
        token.value = response.token || 'fake-token-' + Date.now()
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(response.user))
        return { success: true }
      } else {
        error.value = response.message || 'Error en el login'
        return { success: false, message: error.value }
      }
    } catch (err) {
      error.value = 'Error de conexión. Verifica que tu API esté corriendo.'
      return { success: false, message: error.value }
    } finally {
      loading.value = false
    }
  }

  const register = async (userData) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await apiService.register(userData)
      
      if (response.success) {
        user.value = response.data
        token.value = 'fake-token-' + Date.now()
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(response.data))
        return { success: true }
      } else {
        error.value = response.message || 'Error en el registro'
        return { success: false, message: error.value }
      }
    } catch (err) {
      error.value = 'Error de conexión. Verifica que tu API esté corriendo.'
      return { success: false, message: error.value }
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    error.value = null
  }

  const checkAuth = () => {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    
    if (savedToken && savedUser) {
      token.value = savedToken
      user.value = JSON.parse(savedUser)
    }
  }

  const clearError = () => {
    error.value = null
  }

  // Inicializar estado desde localStorage
  checkAuth()

  return {
    // Estado
    user,
    token,
    loading,
    error,
    
    // Getters
    isAuthenticated,
    currentUser,
    
    // Acciones
    login,
    register,
    logout,
    checkAuth,
    clearError
  }
})
