# Reto 3 - API REST con Array de Books y Parámetros

## 📋 Descripción
API REST que utiliza un **array de objetos** de la clase Book como recurso principal. Implementa endpoints que utilizan **parámetros de consulta (query parameters)** para operaciones CRUD, tal como se especifica en el reto.

## 🎯 Características Específicas del Reto 3

### ✅ **Array de Objetos Book**
- Utiliza un array (`booksArray`) como base de datos en memoria
- Cada elemento es una instancia de la clase Book
- Inicializado con datos de ejemplo

### ✅ **Endpoints con Parámetros**
- **GET /books?id=5** - Busca por parámetro de consulta
- **PUT /books?id=X** - Actualiza usando parámetro
- **DELETE /books?id=X** - Elimina usando parámetro

## 🚀 Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar el Reto 3
npm run reto3
# o
npm run books-array
# o
node reto3.js
```

## 📡 Endpoints API REST

### 📚 **GET /books?id=5**
Obtiene los datos del libro cuyo ID coincide con el parámetro

**Ejemplo de uso:**
```
GET http://localhost:3000/books?id=1
```

**Respuesta exitosa:**
```json
{
  "ok": true,
  "message": "Libro con ID 1 encontrado",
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

### 📚 **GET /books**
Obtiene toda la lista de libros del array

**Ejemplo de uso:**
```
GET http://localhost:3000/books
```

**Respuesta:**
```json
{
  "ok": true,
  "message": "Todos los libros obtenidos",
  "data": [...],
  "total": 3
}
```

### 📝 **POST /books**
Añade un nuevo libro en la lista de libros

**Ejemplo de uso:**
```
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "Nuevo Libro",
  "author": "Autor Ejemplo",
  "year": 2024,
  "genre": "Ficción",
  "pages": 250,
  "isbn": "978-1-234-56789-0"
}
```

**Respuesta:**
```json
{
  "ok": true,
  "message": "Libro añadido exitosamente",
  "data": { /* libro creado */ },
  "arraySize": 4
}
```

### ✏️ **PUT /books?id=X**
Modifica los datos de un libro cuyo ID coincida con el parámetro

**Ejemplo de uso:**
```
PUT http://localhost:3000/books?id=1
Content-Type: application/json

{
  "title": "Título Actualizado",
  "pages": 500
}
```

**Respuesta:**
```json
{
  "ok": true,
  "message": "Libro actualizado exitosamente",
  "data": { /* libro actualizado */ }
}
```

### 🗑️ **DELETE /books?id=X**
Elimina el libro de la lista cuyo ID coincida con el parámetro

**Ejemplo de uso:**
```
DELETE http://localhost:3000/books?id=1
```

**Respuesta:**
```json
{
  "ok": true,
  "message": "Libro eliminado exitosamente",
  "data": { /* libro eliminado */ },
  "remainingBooks": 2
}
```

## 🧪 Colección de Pruebas para Postman

### 1. **Obtener libro por ID (parámetro)**
```
GET http://localhost:3000/books?id=1
```

### 2. **Obtener todos los libros**
```
GET http://localhost:3000/books
```

### 3. **Crear nuevo libro**
```
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "El Quijote Moderno",
  "author": "Autor Contemporáneo",
  "year": 2024,
  "genre": "Novela",
  "pages": 400,
  "isbn": "978-1-111-11111-1"
}
```

### 4. **Actualizar libro (parámetro)**
```
PUT http://localhost:3000/books?id=1
Content-Type: application/json

{
  "title": "Cien años de soledad - Edición especial",
  "pages": 450
}
```

### 5. **Eliminar libro (parámetro)**
```
DELETE http://localhost:3000/books?id=1
```

### 6. **Casos de error - ID no encontrado**
```
GET http://localhost:3000/books?id=999
```

### 7. **Casos de error - Parámetro faltante**
```
PUT http://localhost:3000/books
Content-Type: application/json

{"title": "Test"}
```

## 📊 Datos Precargados en el Array
El array se inicializa con 3 libros:
1. **Cien años de soledad** - Gabriel García Márquez (1967)
2. **Don Quijote de la Mancha** - Miguel de Cervantes (1605)
3. **1984** - George Orwell (1949)

## 🔍 Diferencias con Reto 2

| Aspecto | Reto 2 | Reto 3 |
|---------|--------|--------|
| **Endpoint base** | `/book` | `/books` |
| **Búsqueda por ID** | `/book/:id` | `/books?id=X` |
| **Actualización** | `PUT /book/:id` | `PUT /books?id=X` |
| **Eliminación** | `DELETE /book/:id` | `DELETE /books?id=X` |
| **Parámetros** | Path parameters | Query parameters |
| **Enfoque** | RESTful clásico | Parámetros de consulta |

## ⚠️ Manejo de Errores

### 400 - Bad Request
```json
{
  "ok": false,
  "message": "Parámetro ID requerido",
  "example": "PUT /books?id=1"
}
```

### 404 - Not Found
```json
{
  "ok": false,
  "message": "Libro con ID 999 no encontrado"
}
```

## 📈 Logging en Consola
```
🔍 GET /books?id=1 - 2025-09-29T...
❓ Query: { id: '1' }
📖 Libro encontrado: Cien años de soledad
```

## 🌐 Configuración CORS
- CORS habilitado para comunicación con frontend
- Acepta peticiones desde cualquier origen
- Soporta todos los métodos HTTP necesarios

¡API completamente funcional y lista para pruebas con Postman! 🚀