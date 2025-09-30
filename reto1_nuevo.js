const express = require('express');

const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Middleware personalizado para logging
app.use((req, res, next) => {
    console.log(`Petición recibida del cliente:`);
    console.log(`Método: ${req.method}`);
    console.log(`URL: ${req.url}`);
    console.log(`User-Agent: ${req.get('User-Agent') || 'No especificado'}`);
    console.log('-------------------');
    next();
});

// Endpoint principal - responde con JSON
app.get('/', (req, res) => {
    console.log('📧 Petición recibida en la raíz /');
    res.status(200).json({
        ok: true,
        message: 'Recibido!'
    });
});

// Endpoint para /bye - responde con JSON
app.get('/bye', (req, res) => {
    console.log('👋 Petición recibida en /bye');
    res.status(200).json({
        ok: true,
        message: 'Adiós!'
    });
});

// Middleware para rutas no encontradas
app.use((req, res) => {
    console.log(`❌ Ruta no encontrada: ${req.method} ${req.url}`);
    res.status(404).json({
        ok: false,
        message: 'Ruta no encontrada',
        availableRoutes: ['/', '/bye']
    });
});

// Iniciar servidor
app.listen(port, () => {
    console.log('🌟 ========================================');
    console.log('🚀 SERVIDOR EXPRESS - RETO 1 INICIADO');
    console.log('🌟 ========================================');
    console.log(`📡 Servidor ejecutándose en: http://localhost:${port}`);
    console.log('📋 Rutas disponibles:');
    console.log('   GET / - Mensaje de bienvenida');
    console.log('   GET /bye - Mensaje de despedida');
    console.log('🌟 ========================================');
    console.log('📝 Información de peticiones se mostrará aquí:');
    console.log('');
});