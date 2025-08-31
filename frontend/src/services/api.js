import axios from 'axios'

// Configuración base de axios
const api = axios.create({
  baseURL: '/api', // Usa el proxy de Vite
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para agregar token en headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para manejar respuestas
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Error del servidor
      return Promise.reject({
        success: false,
        message: error.response.data.message || 'Error del servidor',
        status: error.response.status
      })
    } else if (error.request) {
      // Error de conexión
      return Promise.reject({
        success: false,
        message: 'Error de conexión. Verifica que tu API esté corriendo.',
        status: 0
      })
    } else {
      // Error de configuración
      return Promise.reject({
        success: false,
        message: 'Error de configuración',
        status: 0
      })
    }
  }
)

export const apiService = {
  // Login (simulado para demostración)
  async login(credentials) {
    try {
      // Primero intentamos hacer login real con la API
      const response = await api.post('/users/login', credentials)
      return response
    } catch (error) {
      // Si falla, simulamos login con usuarios hardcodeados
      return this.simulateLogin(credentials)
    }
  },

  // Registro
  async register(userData) {
    try {
      const response = await api.post('/users', userData)
      return response
    } catch (error) {
      throw error
    }
  },

  // Obtener usuarios
  async getUsers() {
    try {
      const response = await api.get('/users')
      return response
    } catch (error) {
      throw error
    }
  },

  // Obtener usuario por ID
  async getUserById(id) {
    try {
      const response = await api.get(`/users/${id}`)
      return response
    } catch (error) {
      throw error
    }
  },

  // Health check
  async healthCheck() {
    try {
      const response = await api.get('/health')
      return response
    } catch (error) {
      throw error
    }
  },

  // Login simulado para demostración
  simulateLogin(credentials) {
    const users = [
      { id: 1, name: 'Juan Pérez', email: 'juan@ejemplo.com', password: '123456' },
      { id: 2, name: 'María García', email: 'maria@ejemplo.com', password: '123456' },
      { id: 3, name: 'Carlos López', email: 'carlos@ejemplo.com', password: '123456' }
    ]

    const user = users.find(u => 
      u.email === credentials.email && u.password === credentials.password
    )

    if (user) {
      const { password, ...userWithoutPassword } = user
      return {
        success: true,
        user: userWithoutPassword,
        message: 'Login exitoso'
      }
    } else {
      return {
        success: false,
        message: 'Email o contraseña incorrectos'
      }
    }
  }
}
