const express = require('express');
const cors = require('cors');
const Book = require('./src/models/Book');

const app = express();
const port = 3000;

// Instalar el middleware CORS
app.use(cors());
app.use(express.json());

// Base de datos en memoria
let books = [];
let nextId = 1;

// Datos de ejemplo
const sampleBooks = [
    {
        title: "El Quijote",
        author: "Miguel de Cervantes",
        year: 1605,
        genre: "Novela",
        pages: 863,
        isbn: "978-84-376-0494-7"
    },
    {
        title: "Cien años de soledad",
        author: "Gabriel García Márquez",
        year: 1967,
        genre: "Realismo mágico",
        pages: 432,
        isbn: "978-0-06-088328-7"
    }
];

// Inicializar datos
sampleBooks.forEach(bookData => {
    const book = new Book(nextId++, bookData.title, bookData.author, bookData.year, bookData.genre, bookData.pages, bookData.isbn);
    books.push(book);
});

// GET /book - Obtiene el libro
app.get('/book', (req, res) => {
    console.log(`📚 GET /book - Solicitando todos los libros`);
    res.status(200).json({
        ok: true,
        message: 'Libros obtenidos correctamente',
        data: books,
        total: books.length
    });
});

// POST /book - Crea un nuevo objeto libro
app.post('/book', (req, res) => {
    console.log('📝 POST /book - Creando nuevo libro');
    console.log('Datos recibidos:', req.body);
    
    const { title, author, year, genre, pages, isbn } = req.body;
    
    // Validación básica
    if (!title || !author || !year) {
        return res.status(400).json({
            ok: false,
            message: 'Faltan campos obligatorios: title, author, year'
        });
    }
    
    const newBook = new Book(nextId++, title, author, year, genre, pages, isbn);
    books.push(newBook);
    
    console.log(`✅ Libro creado: ${newBook.title} (ID: ${newBook.id})`);
    res.status(201).json({
        ok: true,
        message: 'Libro creado exitosamente',
        data: newBook
    });
});

// PUT /book - Modifica los datos del libro
app.put('/book', (req, res) => {
    console.log('✏️ PUT /book - Modificando libro');
    
    const { id } = req.body;
    
    if (!id) {
        return res.status(400).json({
            ok: false,
            message: 'Se requiere el ID del libro para modificar'
        });
    }
    
    const bookIndex = books.findIndex(book => book.id === parseInt(id));
    
    if (bookIndex === -1) {
        return res.status(404).json({
            ok: false,
            message: 'Libro no encontrado'
        });
    }
    
    const book = books[bookIndex];
    const oldTitle = book.title;
    book.update(req.body);
    
    console.log(`✅ Libro actualizado: ${oldTitle} -> ${book.title}`);
    res.status(200).json({
        ok: true,
        message: 'Libro modificado exitosamente',
        data: book
    });
});

// DEL /book - Elimina un libro
app.delete('/book', (req, res) => {
    console.log('🗑️ DELETE /book - Eliminando libro');
    
    const { id } = req.body;
    
    if (!id) {
        return res.status(400).json({
            ok: false,
            message: 'Se requiere el ID del libro para eliminar'
        });
    }
    
    const bookIndex = books.findIndex(book => book.id === parseInt(id));
    
    if (bookIndex === -1) {
        return res.status(404).json({
            ok: false,
            message: 'Libro no encontrado'
        });
    }
    
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    console.log(`🗑️ Libro eliminado: ${deletedBook.title} (ID: ${deletedBook.id})`);
    res.status(200).json({
        ok: true,
        message: 'Libro eliminado exitosamente',
        data: deletedBook
    });
});

// Middleware para rutas no encontradas
app.use((req, res) => {
    console.log(`❌ Ruta no encontrada: ${req.method} ${req.url}`);
    res.status(404).json({
        ok: false,
        message: 'Endpoint no encontrado',
        availableEndpoints: {
            'GET /book': 'Obtener todos los libros',
            'POST /book': 'Crear un nuevo libro',
            'PUT /book': 'Actualizar un libro (requiere id en body)',
            'DELETE /book': 'Eliminar un libro (requiere id en body)'
        }
    });
});

// Iniciar servidor
app.listen(port, () => {
    console.log('📚 ========================================');
    console.log('🌟 API REST BOOK - RETO 2 INICIADO');
    console.log('📚 ========================================');
    console.log(`🚀 Servidor corriendo en: http://localhost:${port}`);
    console.log('📋 Endpoints disponibles:');
    console.log('   GET    /book - Obtener todos los libros');
    console.log('   POST   /book - Crear nuevo libro');
    console.log('   PUT    /book - Actualizar libro (id en body)');
    console.log('   DELETE /book - Eliminar libro (id en body)');
    console.log('📚 ========================================');
    console.log(`📖 Libros precargados: ${books.length}`);
    console.log('🔧 CORS habilitado para frontend');
    console.log('📚 ========================================\n');
});