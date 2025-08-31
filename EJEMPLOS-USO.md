# 📚 Ejemplos Prácticos de Uso de la API

## 🚀 Endpoints Disponibles

### 1. **Información de la API**
```bash
GET /
```
**Respuesta:**
```json
{
  "message": "🚀 ¡Bienvenido a tu primera API con Express!",
  "version": "1.0.0",
  "endpoints": {
    "users": "/api/users",
    "posts": "/api/posts",
    "health": "/api/health"
  }
}
```

---

### 2. **Health Check**
```bash
GET /api/health
```
**Respuesta:**
```json
{
  "status": "✅ OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 123.45
}
```

---

### 3. **Obtener Todos los Usuarios**
```bash
GET /api/users
```
**Respuesta:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "name": "Juan Pérez",
      "email": "juan@ejemplo.com"
    },
    {
      "id": 2,
      "name": "María García",
      "email": "maria@ejemplo.com"
    },
    {
      "id": 3,
      "name": "Carlos López",
      "email": "carlos@ejemplo.com"
    }
  ]
}
```

---

### 4. **Obtener Usuario por ID**
```bash
GET /api/users/2
```
**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "name": "María García",
    "email": "maria@ejemplo.com"
  }
}
```

**Si el usuario no existe:**
```bash
GET /api/users/999
```
**Respuesta:**
```json
{
  "success": false,
  "message": "Usuario no encontrado"
}
```

---

### 5. **Crear Nuevo Usuario**
```bash
POST /api/users
Content-Type: application/json

{
  "name": "Ana Martínez",
  "email": "ana@ejemplo.com"
}
```
**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario creado exitosamente",
  "data": {
    "id": 1705312200000,
    "name": "Ana Martínez",
    "email": "ana@ejemplo.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Si faltan datos:**
```bash
POST /api/users
Content-Type: application/json

{
  "name": "Ana Martínez"
}
```
**Respuesta:**
```json
{
  "success": false,
  "message": "Nombre y email son requeridos"
}
```

---

### 6. **Obtener Posts**
```bash
GET /api/posts
```
**Respuesta:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Mi primer post",
      "content": "Contenido del post...",
      "author": "Juan"
    },
    {
      "id": 2,
      "title": "Aprendiendo Express",
      "content": "Express es genial...",
      "author": "María"
    }
  ]
}
```

---

## 🧪 Probar con Postman

### 1. **Configurar Postman**
1. Descarga [Postman](https://www.postman.com/)
2. Crea una nueva colección llamada "Mi API Express"
3. Configura la URL base: `http://localhost:3000` (local) o `https://TU_PROYECTO.vercel.app` (producción)

### 2. **Crear Peticiones**

#### **GET - Obtener usuarios**
- **Method**: GET
- **URL**: `{{base_url}}/api/users`
- **Headers**: Ninguno necesario

#### **POST - Crear usuario**
- **Method**: POST
- **URL**: `{{base_url}}/api/users`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "Nuevo Usuario",
  "email": "nuevo@ejemplo.com"
}
```

---

## 🐍 Probar con Python

### **Instalar requests:**
```bash
pip install requests
```

### **Script de ejemplo:**
```python
import requests
import json

# URL base (cambia por tu URL de Vercel en producción)
BASE_URL = "http://localhost:3000"

def test_api():
    # 1. Obtener información de la API
    response = requests.get(f"{BASE_URL}/")
    print("1. Info de la API:")
    print(json.dumps(response.json(), indent=2))
    print()
    
    # 2. Health check
    response = requests.get(f"{BASE_URL}/api/health")
    print("2. Health check:")
    print(json.dumps(response.json(), indent=2))
    print()
    
    # 3. Obtener usuarios
    response = requests.get(f"{BASE_URL}/api/users")
    print("3. Usuarios:")
    print(json.dumps(response.json(), indent=2))
    print()
    
    # 4. Crear usuario
    new_user = {
        "name": "Usuario Python",
        "email": "python@ejemplo.com"
    }
    response = requests.post(
        f"{BASE_URL}/api/users",
        json=new_user,
        headers={"Content-Type": "application/json"}
    )
    print("4. Usuario creado:")
    print(json.dumps(response.json(), indent=2))
    print()

if __name__ == "__main__":
    test_api()
```

---

## 🌐 Probar con JavaScript (Fetch)

### **En el navegador:**
```javascript
// Función para probar la API
async function testAPI() {
    const baseURL = 'http://localhost:3000'; // Cambia por tu URL de Vercel
    
    try {
        // 1. Obtener información de la API
        const infoResponse = await fetch(baseURL);
        const info = await infoResponse.json();
        console.log('1. Info de la API:', info);
        
        // 2. Obtener usuarios
        const usersResponse = await fetch(`${baseURL}/api/users`);
        const users = await usersResponse.json();
        console.log('2. Usuarios:', users);
        
        // 3. Crear usuario
        const createResponse = await fetch(`${baseURL}/api/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: 'Usuario JavaScript',
                email: 'js@ejemplo.com'
            })
        });
        const newUser = await createResponse.json();
        console.log('3. Usuario creado:', newUser);
        
    } catch (error) {
        console.error('Error:', error);
    }
}

// Ejecutar la función
testAPI();
```

---

## 🔧 Probar con cURL

### **Comandos básicos:**
```bash
# Obtener información de la API
curl http://localhost:3000

# Obtener usuarios
curl http://localhost:3000/api/users

# Obtener usuario específico
curl http://localhost:3000/api/users/1

# Crear usuario
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Usuario cURL","email":"curl@ejemplo.com"}'

# Health check
curl http://localhost:3000/api/health
```

---

## 📱 Probar con Aplicaciones Móviles

### **React Native:**
```javascript
import { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

const APIComponent = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:3000/api/users');
            const data = await response.json();
            setUsers(data.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <View>
            <Button title="Cargar Usuarios" onPress={fetchUsers} />
            {loading && <Text>Cargando...</Text>}
            {users.map(user => (
                <Text key={user.id}>{user.name} - {user.email}</Text>
            ))}
        </View>
    );
};
```

---

## 🎯 Consejos para Testing

1. **Empieza con GET**: Las peticiones GET son más fáciles de probar
2. **Verifica headers**: Asegúrate de que `Content-Type: application/json` esté presente en POST
3. **Maneja errores**: Siempre verifica el código de estado HTTP
4. **Usa variables**: En Postman, usa variables para la URL base
5. **Guarda respuestas**: Guarda ejemplos de respuestas para documentación

---

## 🚨 Errores Comunes

### **CORS Error:**
- Asegúrate de que el servidor esté corriendo
- Verifica que la URL sea correcta
- El middleware CORS está configurado en el servidor

### **404 Not Found:**
- Verifica que la ruta esté escrita correctamente
- Asegúrate de que el servidor esté corriendo
- Revisa que no haya errores de sintaxis en las rutas

### **500 Internal Server Error:**
- Revisa la consola del servidor para ver errores
- Verifica que todas las dependencias estén instaladas
- Asegúrate de que el código no tenga errores de sintaxis
