<template>
  <div class="container">
    <div class="card">
      <div class="logo">
        <h1><i class="fas fa-user-plus"></i> Registro</h1>
        <p>Crea tu nueva cuenta</p>
      </div>

      <!-- Mensajes de error/success -->
      <div v-if="authStore.error" class="error">
        {{ authStore.error }}
      </div>

      <!-- Formulario de registro -->
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="name">Nombre Completo</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="Tu nombre completo"
            required
            :disabled="authStore.loading"
          />
        </div>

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
            minlength="6"
            :disabled="authStore.loading"
          />
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirmar Contraseña</label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            placeholder="Confirma tu contraseña"
            required
            :disabled="authStore.loading"
          />
        </div>

        <button 
          type="submit" 
          class="btn"
          :disabled="authStore.loading || !isFormValid"
        >
          <span v-if="authStore.loading" class="loading"></span>
          <span v-else>Crear Cuenta</span>
        </button>
      </form>

      <!-- Cambiar a login -->
      <div class="toggle-form">
        <p>¿Ya tienes cuenta?</p>
        <button @click="$router.push('/login')" type="button">
          Inicia sesión aquí
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Register',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const form = reactive({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })

    const isFormValid = computed(() => {
      return form.name && 
             form.email && 
             form.password && 
             form.confirmPassword && 
             form.password === form.confirmPassword &&
             form.password.length >= 6
    })

    const handleRegister = async () => {
      if (form.password !== form.confirmPassword) {
        authStore.error = 'Las contraseñas no coinciden'
        return
      }

      if (form.password.length < 6) {
        authStore.error = 'La contraseña debe tener al menos 6 caracteres'
        return
      }

      const userData = {
        name: form.name,
        email: form.email,
        password: form.password
      }

      const result = await authStore.register(userData)
      
      if (result.success) {
        // Limpiar formulario
        form.name = ''
        form.email = ''
        form.password = ''
        form.confirmPassword = ''
        
        // Redirigir al dashboard
        router.push('/dashboard')
      }
    }

    return {
      form,
      authStore,
      isFormValid,
      handleRegister
    }
  }
}
</script>
