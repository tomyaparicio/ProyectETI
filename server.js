const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Crear la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de seguridad y utilidades
app.use(helmet()); // Seguridad básica
app.use(cors()); // Permite peticiones desde otros dominios
app.use(morgan('combined')); // Logs de peticiones
app.use(express.json()); // Parsea JSON en el body
app.use(express.urlencoded({ extended: true })); // Parsea datos de formularios

// Middleware personalizado para logging
app.use((req, res, next) => {
    console.log(`🔄 ${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        message: '🚀 ¡Bienvenido a tu primera API con Express!',
        version: '1.0.0',
        endpoints: {
            users: '/api/users',
            posts: '/api/posts',
            health: '/api/health'
        }
    });
});

// Ruta de salud (health check)
app.get('/api/health', (req, res) => {
    res.json({
        status: '✅ OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// ===== RUTAS DE USUARIOS =====
app.get('/api/users', (req, res) => {
    // Simulamos una base de datos con un array
    const users = [
        { id: 1, name: 'Juan Pérez', email: 'juan@ejemplo.com' },
        { id: 2, name: 'María García', email: 'maria@ejemplo.com' },
        { id: 3, name: 'Carlos López', email: 'carlos@ejemplo.com' }
    ];
    
    res.json({
        success: true,
        count: users.length,
        data: users
    });
});

app.get('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const users = [
        { id: 1, name: 'Juan Pérez', email: 'juan@ejemplo.com' },
        { id: 2, name: 'María García', email: 'maria@ejemplo.com' },
        { id: 3, name: 'Carlos López', email: 'carlos@ejemplo.com' }
    ];
    
    const user = users.find(u => u.id === parseInt(id));
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado'
        });
    }
    
    res.json({
        success: true,
        data: user
    });
});

app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    
    // Validación básica
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Nombre y email son requeridos'
        });
    }
    
    // Simulamos crear un usuario
    const newUser = {
        id: Date.now(), // ID único simple
        name,
        email,
        createdAt: new Date().toISOString()
    };
    
    res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: newUser
    });
});

// ===== RUTAS DE POSTS =====
app.get('/api/posts', (req, res) => {
    const posts = [
        { id: 1, title: 'Mi primer post', content: 'Contenido del post...', author: 'Juan' },
        { id: 2, title: 'Aprendiendo Express', content: 'Express es genial...', author: 'María' }
    ];
    
    res.json({
        success: true,
        count: posts.length,
        data: posts
    });
});

// ===== MANEJO DE ERRORES =====
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada'
    });
});

app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📚 Documentación disponible en http://localhost:${PORT}`);
    console.log(`💚 Health check en http://localhost:${PORT}/api/health`);
});
