# Nuevos Retos Express - Día 3

Este documento describe los nuevos retos implementados siguiendo las especificaciones exactas de las imágenes.

## 🚀 Reto 1 Nuevo: Servidor Express con Logging

### Descripción
Servidor web con Express que:
1. Muestra por consola "Petición recibida del cliente" por cada conexión
2. Muestra la URL, método y user-agent por el que se está haciendo la petición
3. Retorna un mensaje JSON con status 200: `{ ok: true, message: 'Recibido!' }`
4. Para `/bye` retorna: `{ ok: true, message: 'Adiós!' }`

### Ejecución
```bash
npm run reto1-nuevo
# o
npm run nuevo1
```

### Endpoints
- `GET /` - Responde con "Recibido!"
- `GET /bye` - Responde con "Adiós!"

### Pruebas con Postman
- URL: `http://localhost:3000/`
- URL: `http://localhost:3000/bye`

---

## 📚 Reto 2 Nuevo: API REST para Clase Book

### Descripción
API REST para la clase Book con los siguientes endpoints:
- `GET /book` - Obtiene el libro
- `POST /book` - Crea un nuevo objeto libro
- `PUT /book` - Modifica los datos del libro
- `DEL /book` - Elimina un libro

### Características
- Clase Book en JavaScript dentro de `src/models/`
- Middleware CORS instalado con `npm install cors`
- Uso de `app.use(cors())`

### Ejecución
```bash
npm run reto2-nuevo
# o
npm run nuevo2
```

### Endpoints
- `GET /book` - Obtener todos los libros
- `POST /book` - Crear nuevo libro (datos en body)
- `PUT /book` - Actualizar libro (id en body)
- `DELETE /book` - Eliminar libro (id en body)

### Ejemplo POST
```json
{
  "title": "Nuevo Libro",
  "author": "Autor Ejemplo",
  "year": 2024,
  "genre": "Ficción",
  "pages": 250,
  "isbn": "978-1-234-56789-0"
}
```

---

## 📖 Reto 3 Nuevo: API REST con Array y Parámetros

### Descripción
API REST cuyo recurso sea un array de objetos de la clase Book con endpoints que usan parámetros:

- `GET /books?id=5` - Obtiene datos del libro cuyo id coincide con el parámetro
- `GET /books` - Obtiene toda la lista de libros
- `POST /books` - Añade un nuevo libro en la lista
- `PUT /books` - Modifica datos de un libro cuyo id coincida con el parámetro
- `DEL /books` - Elimina el libro cuyo id coincida con el parámetro

### Ejecución
```bash
npm run reto3-nuevo
# o
npm run nuevo3
```

### Endpoints
- `GET /books` - Obtener toda la lista
- `GET /books?id=1` - Obtener libro específico por ID
- `POST /books` - Añadir nuevo libro a la lista
- `PUT /books?id=1` - Modificar libro por parámetro
- `DELETE /books?id=1` - Eliminar libro por parámetro

### Características
- Utiliza query parameters (`?id=X`)
- Array de objetos Book
- Middleware CORS habilitado
- Validaciones de parámetros

---

## 🛠️ Instalación y Configuración

### Prerequisitos
```bash
npm install express cors
```

### Scripts Disponibles
```bash
# Retos nuevos
npm run nuevo1    # Reto 1 - Servidor con logging
npm run nuevo2    # Reto 2 - API REST Book
npm run nuevo3    # Reto 3 - API REST con parámetros

# Alias alternativos
npm run reto1-nuevo
npm run reto2-nuevo  
npm run reto3-nuevo
```

### Estructura del Proyecto
```
├── reto1_nuevo.js          # Servidor Express con logging
├── reto2_nuevo.js          # API REST Book básica
├── reto3_nuevo.js          # API REST Book con parámetros
├── src/
│   └── models/
│       └── Book.js         # Clase Book reutilizable
└── package.json            # Scripts y dependencias
```

---

## 🧪 Pruebas con Postman

### Reto 1
- `GET http://localhost:3000/`
- `GET http://localhost:3000/bye`

### Reto 2
- `GET http://localhost:3000/book`
- `POST http://localhost:3000/book` (con datos en body)
- `PUT http://localhost:3000/book` (con id en body)
- `DELETE http://localhost:3000/book` (con id en body)

### Reto 3
- `GET http://localhost:3000/books`
- `GET http://localhost:3000/books?id=1`
- `POST http://localhost:3000/books` (con datos en body)
- `PUT http://localhost:3000/books?id=1` (con datos en body)
- `DELETE http://localhost:3000/books?id=1`

¡Todos los retos están listos para ser probados! 🎉