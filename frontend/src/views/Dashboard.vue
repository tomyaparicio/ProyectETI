<template>
  <div class="container">
    <div class="card">
      <div class="logo">
        <h1><i class="fas fa-tachometer-alt"></i> Dashboard</h1>
        <p>Bienvenido a tu panel de control</p>
      </div>

      <!-- Información del usuario -->
      <div class="user-info">
        <h3><i class="fas fa-user"></i> Información del Usuario</h3>
        <p><strong>ID:</strong> {{ authStore.currentUser?.id }}</p>
        <p><strong>Nombre:</strong> {{ authStore.currentUser?.name }}</p>
        <p><strong>Email:</strong> {{ authStore.currentUser?.email }}</p>
        <p><strong>Token:</strong> {{ authStore.token?.substring(0, 20) }}...</p>
      </div>

      <!-- Botón de logout -->
      <button @click="handleLogout" class="logout-btn">
        <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
      </button>

      <!-- Pruebas de API -->
      <div style="margin-top: 30px;">
        <h3 style="margin-bottom: 15px; color: #333;">
          <i class="fas fa-code"></i> Pruebas de API
        </h3>
        
        <div style="display: grid; gap: 15px;">
          <button @click="testHealthCheck" class="btn" style="margin-bottom: 10px;">
            <i class="fas fa-heartbeat"></i> Health Check API
          </button>
          
          <button @click="testGetUsers" class="btn" style="margin-bottom: 10px;">
            <i class="fas fa-users"></i> Obtener Usuarios API
          </button>
          
          <button @click="testCreateUser" class="btn" style="margin-bottom: 10px;">
            <i class="fas fa-user-plus"></i> Crear Usuario API
          </button>
        </div>

        <!-- Resultados de las pruebas -->
        <div v-if="apiResults" style="margin-top: 20px;">
          <h4 style="margin-bottom: 10px; color: #333;">Resultados de las Pruebas:</h4>
          <div style="background: #f8f9fa; padding: 15px; border-radius: 10px; font-family: monospace; font-size: 12px; overflow-x: auto;">
            <pre>{{ JSON.stringify(apiResults, null, 2) }}</pre>
          </div>
        </div>

        <!-- Estado de la API -->
        <div v-if="apiStatus" style="margin-top: 15px;">
          <div :class="apiStatus.success ? 'success' : 'error'">
            <strong>{{ apiStatus.success ? '✅ Éxito' : '❌ Error' }}:</strong> 
            {{ apiStatus.message }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { apiService } from '../services/api'

export default {
  name: 'Dashboard',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    
    const apiResults = ref(null)
    const apiStatus = ref(null)

    const handleLogout = () => {
      authStore.logout()
      router.push('/login')
    }

    const testHealthCheck = async () => {
      try {
        apiStatus.value = { success: true, message: 'Probando Health Check...' }
        const result = await apiService.healthCheck()
        apiResults.value = result
        apiStatus.value = { success: true, message: 'Health Check exitoso' }
      } catch (error) {
        apiResults.value = error
        apiStatus.value = { success: false, message: error.message }
      }
    }

    const testGetUsers = async () => {
      try {
        apiStatus.value = { success: true, message: 'Obteniendo usuarios...' }
        const result = await apiService.getUsers()
        apiResults.value = result
        apiStatus.value = { success: true, message: 'Usuarios obtenidos exitosamente' }
      } catch (error) {
        apiResults.value = error
        apiStatus.value = { success: false, message: error.message }
      }
    }

    const testCreateUser = async () => {
      try {
        apiStatus.value = { success: true, message: 'Creando usuario de prueba...' }
        const userData = {
          name: 'Usuario Prueba ' + Date.now(),
          email: 'prueba' + Date.now() + '@ejemplo.com'
        }
        const result = await apiService.register(userData)
        apiResults.value = result
        apiStatus.value = { success: true, message: 'Usuario creado exitosamente' }
      } catch (error) {
        apiResults.value = error
        apiStatus.value = { success: false, message: error.message }
      }
    }

    return {
      authStore,
      apiResults,
      apiStatus,
      handleLogout,
      testHealthCheck,
      testGetUsers,
      testCreateUser
    }
  }
}
</script>
