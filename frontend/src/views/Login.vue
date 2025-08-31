<template>
  <div class="container login">
    <div class="card">
      <div class="logo">
        <h1><i class="fas fa-user-circle"></i> Login</h1>
        <p>Inicia sesión en tu cuenta</p>
      </div>

      <!-- Mensajes de error/success -->
      <div v-if="authStore.error" class="error">
        {{ authStore.error }}
      </div>

      <!-- Formulario de login -->
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="tu@email.com"
            required
            :disabled="authStore.loading"
          />
        </div>

        <div class="form-group">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="Tu contraseña"
            required
            :disabled="authStore.loading"
          />
        </div>

        <button 
          type="submit" 
          class="btn"
          :disabled="authStore.loading || !form.email || !form.password"
        >
          <span v-if="authStore.loading" class="loading"></span>
          <span v-else>Iniciar Sesión</span>
        </button>
      </form>

      <!-- Usuarios de prueba -->
      <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px;">
        <h4 style="margin-bottom: 10px; color: #333;">Usuarios de Prueba:</h4>
        <div style="font-size: 12px; color: #666;">
          <p><strong>Email:</strong> juan@ejemplo.com | <strong>Pass:</strong> 123456</p>
          <p><strong>Email:</strong> maria@ejemplo.com | <strong>Pass:</strong> 123456</p>
          <p><strong>Email:</strong> carlos@ejemplo.com | <strong>Pass:</strong> 123456</p>
        </div>
      </div>

      <!-- Cambiar a registro -->
      <div class="toggle-form">
        <p>¿No tienes cuenta?</p>
        <button @click="$router.push('/register')" type="button">
          Regístrate aquí
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const form = reactive({
      email: '',
      password: ''
    })

    const handleLogin = async () => {
      const result = await authStore.login(form)
      
      if (result.success) {
        // Limpiar formulario
        form.email = ''
        form.password = ''
        
        // Redirigir al dashboard
        router.push('/dashboard')
      }
    }

    return {
      form,
      authStore,
      handleLogin
    }
  }
}
</script>

<style>
/* Sobrescribir estilos globales para centrar perfectamente */
.container.login {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-height: 100vh !important;
  width: 100% !important;
  margin: 0 !important;
  padding: 20px !important;
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
}

.container.login .card {
  margin: 0 auto !important;
  max-width: 400px !important;
  width: 100% !important;
  flex-shrink: 0 !important;
}
</style>
