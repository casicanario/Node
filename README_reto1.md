# Reto 1 - Servidor Web con Express

## 📋 Descripción
Servidor web creado con Express que cumple con los siguientes requisitos:

1. ✅ Muestra por consola "Petición recibida del cliente" por cada conexión
2. ✅ Muestra la URL, método y user-agent de cada petición
3. ✅ Devuelve respuesta JSON con status 200 y mensaje "Recibido!" en la ruta principal
4. ✅ Ruta `/bye` que devuelve mensaje "Adiós!"
5. ✅ Preparado para pruebas con Postman

## 🚀 Cómo ejecutar

### Opción 1: Con npm scripts
```bash
npm start
# o
npm run reto1
```

### Opción 2: Directamente con Node
```bash
node reto1.js
```

## 🌐 Rutas disponibles

| Método | Ruta | Descripción | Respuesta |
|--------|------|-------------|-----------|
| GET | `/` | Ruta principal | `{"ok": true, "message": "Recibido!"}` |
| POST | `/` | Enviar datos | `{"ok": true, "message": "Recibido!", "data": {...}}` |
| GET | `/bye` | Despedida | `{"ok": true, "message": "Adiós!"}` |
| POST | `/bye` | Despedida con datos | `{"ok": true, "message": "Adiós!", "data": {...}}` |

## 🧪 Pruebas con Postman

### 1. GET a la ruta principal
```
GET http://localhost:3000/
```
**Respuesta esperada:**
```json
{
  "ok": true,
  "message": "Recibido!"
}
```

### 2. GET a la ruta /bye
```
GET http://localhost:3000/bye
```
**Respuesta esperada:**
```json
{
  "ok": true,
  "message": "Adiós!"
}
```

### 3. POST con datos JSON
```
POST http://localhost:3000/
Content-Type: application/json

{
  "nombre": "Juan",
  "mensaje": "Hola servidor!"
}
```
**Respuesta esperada:**
```json
{
  "ok": true,
  "message": "Recibido!",
  "data": {
    "nombre": "Juan",
    "mensaje": "Hola servidor!"
  }
}
```

### 4. POST a /bye con datos
```
POST http://localhost:3000/bye
Content-Type: application/json

{
  "despedida": "Hasta luego!"
}
```
**Respuesta esperada:**
```json
{
  "ok": true,
  "message": "Adiós!",
  "data": {
    "despedida": "Hasta luego!"
  }
}
```

## 📝 Información mostrada en consola

Por cada petición, el servidor muestra:
- 🌐 Petición recibida del cliente
- 📍 URL solicitada
- 🔧 Método HTTP utilizado
- 🖥️ User-Agent del cliente
- 📡 IP del cliente
- ⏰ Fecha y hora de la petición

## 🛠️ Características técnicas

- **Framework**: Express.js v5.1.0
- **Puerto**: 3000
- **Middleware**: JSON parser incluido
- **Logging**: Información detallada de cada petición
- **Manejo de errores**: Rutas 404 con respuesta JSON
- **Métodos soportados**: GET y POST

## 🔧 Comandos útiles

```bash
# Instalar dependencias (si es necesario)
npm install

# Iniciar servidor
npm start

# Ver logs en tiempo real mientras haces peticiones con Postman
```

## 📊 Ejemplo de salida en consola

```
🚀 =======================================
🌟 SERVIDOR EXPRESS INICIADO
🚀 =======================================
📡 Servidor corriendo en: http://localhost:3000
📋 Rutas disponibles:
   GET  / - Mensaje de bienvenida
   POST / - Recibir datos JSON
   GET  /bye - Mensaje de despedida
   POST /bye - Despedida con datos
🚀 =======================================
💡 Usa Ctrl+C para detener el servidor
🔧 Listo para probar con Postman!
🚀 =======================================

=== NUEVA CONEXIÓN ===
🌐 Petición recibida del cliente
📍 URL: /
🔧 Método: GET
🖥️  User-Agent: PostmanRuntime/7.32.3
📡 IP del cliente: ::1
⏰ Fecha y hora: 2025-09-29T...
====================

✅ Enviando respuesta: { ok: true, message: 'Recibido!' }
```