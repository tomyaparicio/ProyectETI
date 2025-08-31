# 🚀 Guía de Despliegue en Vercel

## 📋 Prerrequisitos

1. **Tener Node.js instalado** (versión 16 o superior)
2. **Tener Git instalado**
3. **Tener una cuenta en GitHub**
4. **Tener una cuenta en Vercel**

---

## 🛠️ Paso 1: Preparar el Proyecto Local

### 1.1 Instalar dependencias
```bash
npm install
```

### 1.2 Crear archivo .env
Copia el archivo `env.example` y renómbralo a `.env`:
```bash
cp env.example .env
```

### 1.3 Probar localmente
```bash
npm run dev
```

Tu API estará disponible en: `http://localhost:3000`

---

## 📚 Paso 2: Subir a GitHub

### 2.1 Inicializar Git
```bash
git init
git add .
git commit -m "Primer commit: API básica con Express"
```

### 2.2 Crear repositorio en GitHub
1. Ve a [github.com](https://github.com)
2. Haz clic en "New repository"
3. Dale un nombre (ej: `mi-api-express`)
4. **NO** inicialices con README, .gitignore o license
5. Haz clic en "Create repository"

### 2.3 Conectar y subir
```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

---

## 🌍 Paso 3: Desplegar en Vercel

### 3.1 Conectar con Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Inicia sesión con tu cuenta de GitHub
3. Haz clic en "New Project"
4. Selecciona tu repositorio de GitHub
5. Haz clic en "Import"

### 3.2 Configuración del proyecto
- **Framework Preset**: Node.js
- **Root Directory**: `./` (dejar por defecto)
- **Build Command**: `npm install` (dejar por defecto)
- **Output Directory**: `./` (dejar por defecto)
- **Install Command**: `npm install` (dejar por defecto)

### 3.3 Variables de entorno (opcional)
Si tienes variables de entorno, agrégalas en la sección "Environment Variables":
- `NODE_ENV` = `production`
- `PORT` = `3000`

### 3.4 Desplegar
Haz clic en "Deploy" y espera unos minutos.

---

## ✅ Paso 4: Verificar el Despliegue

### 4.1 Tu API estará disponible en:
```
https://TU_PROYECTO.vercel.app
```

### 4.2 Endpoints disponibles:
- **GET** `/` - Información de la API
- **GET** `/api/health` - Estado del servidor
- **GET** `/api/users` - Lista de usuarios
- **GET** `/api/users/:id` - Usuario específico
- **POST** `/api/users` - Crear usuario
- **GET** `/api/posts` - Lista de posts

---

## 🔄 Despliegues Automáticos

### Cada vez que hagas push a GitHub:
1. Vercel detectará automáticamente los cambios
2. Construirá tu proyecto
3. Lo desplegará en una nueva URL
4. Si todo está bien, actualizará tu URL principal

---

## 🐛 Solución de Problemas Comunes

### Error: "Module not found"
- Verifica que `package.json` tenga todas las dependencias
- Asegúrate de que `node_modules` esté en `.gitignore`

### Error: "Port already in use"
- Cambia el puerto en `.env` o `server.js`
- O mata el proceso que está usando el puerto

### Error en Vercel: "Build failed"
- Revisa los logs de build en Vercel
- Verifica que tu código funcione localmente
- Asegúrate de que `vercel.json` esté configurado correctamente

---

## 📱 Probar tu API

### Con Postman:
1. Descarga [Postman](https://www.postman.com/)
2. Crea una nueva petición GET a tu URL de Vercel
3. Prueba los diferentes endpoints

### Con cURL:
```bash
# Obtener información de la API
curl https://TU_PROYECTO.vercel.app

# Obtener usuarios
curl https://TU_PROYECTO.vercel.app/api/users

# Crear usuario
curl -X POST https://TU_PROYECTO.vercel.app/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Nuevo Usuario","email":"nuevo@ejemplo.com"}'
```

---

## 🎯 Próximos Pasos

1. **Agregar base de datos real** (MongoDB, PostgreSQL, etc.)
2. **Implementar autenticación** (JWT, OAuth)
3. **Agregar validación de datos** (Joi, express-validator)
4. **Implementar tests** (Jest, Mocha)
5. **Agregar documentación automática** (Swagger)

---

## 🎉 ¡Felicidades!

Tu API está ahora disponible en internet y se actualiza automáticamente cada vez que haces cambios. ¡Has desplegado tu primera aplicación Node.js en la nube!
