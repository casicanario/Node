# Reto 2 - API REST para Books

## 📋 Descripción
API REST completa para gestionar libros utilizando la clase Book. Implementa todos los endpoints CRUD requeridos y está preparada para comunicación con frontend mediante CORS.

## 🏗️ Arquitectura
```
📁 src/
  📁 models/
    📄 Book.js         - Clase Book con validaciones
📄 reto2.js           - Servidor API REST
📄 package.json       - Configuración y dependencias
```

## 🚀 Instalación y Ejecución

### Instalar dependencias:
```bash
npm install
```

### Ejecutar la API:
```bash
# Opción 1: Con npm script
npm run reto2
# o
npm run books-api

# Opción 2: Directamente con Node
node reto2.js
```

## 📡 Endpoints API REST

### 📚 **GET /book**
Obtiene todos los libros
```json
// Respuesta
{
  "ok": true,
  "message": "Libros obtenidos exitosamente",
  "data": [...],
  "total": 3
}
```

### 📖 **GET /book/:id**
Obtiene un libro específico por ID
```json
// Respuesta exitosa
{
  "ok": true,
  "message": "Libro encontrado",
  "data": {
    "id": 1,
    "title": "Cien años de soledad",
    "author": "Gabriel García Márquez",
    "year": 1967,
    "genre": "Realismo mágico",
    "pages": 432,
    "isbn": "978-0-06-088328-7",
    "createdAt": "2025-09-29T...",
    "updatedAt": "2025-09-29T..."
  }
}
```

### 📝 **POST /book**
Crea un nuevo libro
```json
// Body de la petición
{
  "title": "El Principito",
  "author": "Antoine de Saint-Exupéry",
  "year": 1943,
  "genre": "Literatura infantil",
  "pages": 96,
  "isbn": "978-0-15-601219-2"
}

// Respuesta
{
  "ok": true,
  "message": "Libro creado exitosamente",
  "data": { /* libro creado con ID asignado */ }
}
```

### ✏️ **PUT /book/:id**
Actualiza un libro existente
```json
// Body de la petición (campos a actualizar)
{
  "title": "Título actualizado",
  "year": 2024
}

// Respuesta
{
  "ok": true,
  "message": "Libro actualizado exitosamente",
  "data": { /* libro actualizado */ }
}
```

### 🗑️ **DELETE /book/:id**
Elimina un libro
```json
// Respuesta
{
  "ok": true,
  "message": "Libro eliminado exitosamente",
  "data": { /* libro eliminado */ }
}
```

## 🧪 Pruebas con Postman

### Colección de pruebas sugeridas:

1. **GET Todos los libros**
   ```
   GET http://localhost:3000/book
   ```

2. **GET Libro específico**
   ```
   GET http://localhost:3000/book/1
   ```

3. **POST Crear libro**
   ```
   POST http://localhost:3000/book
   Content-Type: application/json
   
   {
     "title": "Nuevo Libro",
     "author": "Autor Ejemplo",
     "year": 2024,
     "genre": "Ficción",
     "pages": 200,
     "isbn": "978-1-234-56789-0"
   }
   ```

4. **PUT Actualizar libro**
   ```
   PUT http://localhost:3000/book/1
   Content-Type: application/json
   
   {
     "title": "Título Actualizado",
     "pages": 450
   }
   ```

5. **DELETE Eliminar libro**
   ```
   DELETE http://localhost:3000/book/1
   ```

## 📊 Datos Precargados
La API incluye 3 libros de ejemplo:
- Cien años de soledad (Gabriel García Márquez)
- Don Quijote de la Mancha (Miguel de Cervantes)
- 1984 (George Orwell)

## ✅ Validaciones
La clase Book incluye validaciones para:
- ✅ Título obligatorio
- ✅ Autor obligatorio
- ✅ Año válido (1000 - año actual)
- ✅ Páginas mayor a 0

## 🌐 Características
- **CORS habilitado** - Comunicación con frontend
- **Logging detallado** - Seguimiento de peticiones
- **Validación de datos** - Respuestas de error informativas
- **Manejo de errores** - Respuestas consistentes
- **Base de datos en memoria** - Datos persistentes durante la sesión
- **IDs auto-incrementales** - Gestión automática de identificadores

## 🔧 Respuestas de Error

### 400 - Bad Request (Datos inválidos)
```json
{
  "ok": false,
  "message": "Datos inválidos",
  "errors": ["El título es obligatorio", "El año debe ser válido"]
}
```

### 404 - Not Found (Libro no encontrado)
```json
{
  "ok": false,
  "message": "Libro no encontrado",
  "data": null
}
```

### 404 - Not Found (Endpoint no encontrado)
```json
{
  "ok": false,
  "message": "Endpoint no encontrado",
  "availableEndpoints": { /* lista de endpoints */ }
}
```

## 📈 Logging en Consola
```
🔍 POST /book - 2025-09-29T...
📦 Body: {
  "title": "Nuevo Libro",
  "author": "Autor Ejemplo"
}
📝 Creando nuevo libro
✅ Libro creado: Nuevo Libro (ID: 4)
```

¡La API está lista y completamente funcional para pruebas con Postman! 🚀