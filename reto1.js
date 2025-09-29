const express = require('express');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Middleware para mostrar información de cada petición
app.use((req, res, next) => {
    console.log('\n=== NUEVA CONEXIÓN ===');
    console.log('🌐 Petición recibida del cliente');
    console.log(`📍 URL: ${req.url}`);
    console.log(`🔧 Método: ${req.method}`);
    console.log(`🖥️  User-Agent: ${req.get('User-Agent')}`);
    console.log(`📡 IP del cliente: ${req.ip}`);
    console.log(`⏰ Fecha y hora: ${new Date().toISOString()}`);
    console.log('====================\n');
    next();
});

// Ruta principal - Devuelve mensaje JSON con status 200
app.get('/', (req, res) => {
    const response = {
        ok: true,
        message: 'Recibido!'
    };
    
    console.log('✅ Enviando respuesta:', response);
    res.status(200).json(response);
});

// Ruta /bye - Devuelve mensaje de despedida
app.get('/bye', (req, res) => {
    const response = {
        ok: true,
        message: 'Adiós!'
    };
    
    console.log('👋 Enviando despedida:', response);
    res.status(200).json(response);
});

// Ruta para manejar POST (para pruebas con Postman)
app.post('/', (req, res) => {
    const response = {
        ok: true,
        message: 'Recibido!',
        data: req.body // Incluir los datos enviados en el POST
    };
    
    console.log('📨 Datos recibidos en POST:', req.body);
    console.log('✅ Enviando respuesta:', response);
    res.status(200).json(response);
});

// Ruta POST para /bye
app.post('/bye', (req, res) => {
    const response = {
        ok: true,
        message: 'Adiós!',
        data: req.body
    };
    
    console.log('📨 Datos recibidos en POST /bye:', req.body);
    console.log('👋 Enviando despedida:', response);
    res.status(200).json(response);
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
    const response = {
        ok: false,
        message: 'Ruta no encontrada',
        availableRoutes: ['/', '/bye']
    };
    
    console.log('❌ Ruta no encontrada:', req.originalUrl);
    res.status(404).json(response);
});

// Iniciar el servidor
app.listen(port, () => {
    console.log('🚀 =======================================');
    console.log('🌟 SERVIDOR EXPRESS INICIADO');
    console.log('🚀 =======================================');
    console.log(`📡 Servidor corriendo en: http://localhost:${port}`);
    console.log('📋 Rutas disponibles:');
    console.log('   GET  / - Mensaje de bienvenida');
    console.log('   POST / - Recibir datos JSON');
    console.log('   GET  /bye - Mensaje de despedida');
    console.log('   POST /bye - Despedida con datos');
    console.log('🚀 =======================================');
    console.log('💡 Usa Ctrl+C para detener el servidor');
    console.log('🔧 Listo para probar con Postman!');
    console.log('🚀 =======================================\n');
});