# ⚡ Instrucciones Rápidas - Frontend Vue.js

## 🚀 ¡En 3 minutos tendrás tu frontend funcionando!

---

## 📋 Prerrequisitos

1. **Tu API de Express** debe estar corriendo en `http://localhost:3000`
2. **Node.js** instalado (versión 16 o superior)

---

## 🛠️ Instalación y Ejecución

### **Paso 1: Instalar dependencias**
```bash
cd frontend
npm install
```

### **Paso 2: Ejecutar en desarrollo**
```bash
npm run dev
```

### **Paso 3: ¡Listo!**
Tu aplicación estará en: `http://localhost:3001`

---

## 🔐 Usar la Aplicación

### **Login con usuarios de prueba:**
- **Email:** `juan@ejemplo.com` | **Password:** `123456`
- **Email:** `maria@ejemplo.com` | **Password:** `123456`
- **Email:** `carlos@ejemplo.com` | **Password:** `123456`

### **Flujo de uso:**
1. **Login** → Usa credenciales de prueba
2. **Dashboard** → Ve tu información y prueba la API
3. **Logout** → Cierra sesión

---

## 🧪 Probar tu API

En el dashboard tienes botones para:
- ✅ **Health Check** - Verifica que tu API funcione
- 👥 **Obtener Usuarios** - Lista usuarios de tu API
- ➕ **Crear Usuario** - Crea usuarios en tu API

---

## 🎯 Características

- 🔐 **Login/Registro** completo
- 🎨 **UI moderna** con gradientes
- 📱 **Responsive** para móviles
- 🔄 **Hot reload** en desarrollo
- 🚀 **Integración automática** con tu API

---

## 🚨 Si algo no funciona

1. **Verifica que tu API esté corriendo** en puerto 3000
2. **Revisa la consola** del navegador
3. **Ejecuta** `npm install` en la carpeta frontend
4. **Verifica** que no haya otro proceso en puerto 3001

---

## 📁 Archivos Importantes

- **`src/views/Login.vue`** - Página de login
- **`src/views/Register.vue`** - Página de registro
- **`src/views/Dashboard.vue`** - Panel principal
- **`src/stores/auth.js`** - Manejo de autenticación
- **`src/services/api.js`** - Conexión con tu API

---

**¡Tu frontend está listo para usar! 🎉**
