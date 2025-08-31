# ⚡ Instrucciones Rápidas para Empezar

## 🚀 ¡En 5 minutos tendrás tu API funcionando!

---

## 📋 Paso 1: Instalar Node.js
1. Ve a [nodejs.org](https://nodejs.org/)
2. Descarga la versión LTS (recomendada)
3. Instala siguiendo las instrucciones
4. Verifica instalación: `node --version` y `npm --version`

---

## 🛠️ Paso 2: Instalar Dependencias
```bash
npm install
```

---

## ⚙️ Paso 3: Configurar Variables de Entorno
```bash
# Copia el archivo de ejemplo
cp env.example .env

# Edita .env si quieres cambiar el puerto
# PORT=3000
```

---

## 🚀 Paso 4: Ejecutar la API
```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

---

## ✅ Paso 5: ¡Probar tu API!
- **API Info**: http://localhost:3000
- **Health Check**: http://localhost:3000/api/health
- **Usuarios**: http://localhost:3000/api/users
- **Posts**: http://localhost:3000/api/posts

---

## 🌐 Paso 6: Desplegar en Vercel
1. Sube tu código a GitHub
2. Conecta tu repo a [vercel.com](https://vercel.com)
3. ¡Tu API estará en internet!

---

## 📚 Archivos Importantes

- **`README.md`** - Explicación completa de todo
- **`server.js`** - Código principal de la API
- **`package.json`** - Dependencias y scripts
- **`GUIA-DESPLIEGUE.md`** - Cómo subir a Vercel
- **`EJEMPLOS-USO.md`** - Cómo usar la API

---

## 🎯 Endpoints Disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Información de la API |
| GET | `/api/health` | Estado del servidor |
| GET | `/api/users` | Lista de usuarios |
| GET | `/api/users/:id` | Usuario específico |
| POST | `/api/users` | Crear usuario |
| GET | `/api/posts` | Lista de posts |

---

## 🔧 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start

# Ver logs
npm run dev

# Detener servidor
Ctrl + C
```

---

## 🚨 Si algo no funciona

1. **Verifica que Node.js esté instalado**: `node --version`
2. **Verifica que las dependencias estén instaladas**: `npm install`
3. **Verifica que el puerto 3000 esté libre**
4. **Revisa la consola para errores**
5. **Lee el README.md completo**

---

## 💡 Próximos Pasos

1. **Modifica las rutas** en `server.js`
2. **Agrega nuevas funcionalidades**
3. **Conecta una base de datos real**
4. **Implementa autenticación**
5. **Agrega validación de datos**

---

## 🆘 ¿Necesitas Ayuda?

- **Documentación oficial**: [expressjs.com](https://expressjs.com/)
- **Comunidad**: Stack Overflow, Reddit r/nodejs
- **Tutoriales**: YouTube, Udemy, freeCodeCamp

---

**¡Tu API está lista para usar! 🎉**
