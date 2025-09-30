const express = require('express');
const cors = require('cors');
const Book = require('./src/models/Book');

const app = express();
const port = 3000;

// Instalar el middleware CORS
app.use(cors());
app.use(express.json());

// Array de objetos de la clase Book
let books = [];
let nextId = 1;

// Datos de ejemplo para inicializar
const sampleBooksData = [
    {
        title: "1984",
        author: "George Orwell",
        year: 1949,
        genre: "Distopía",
        pages: 328,
        isbn: "978-0-452-28423-4"
    },
    {
        title: "El principito",
        author: "Antoine de Saint-Exupéry",
        year: 1943,
        genre: "Literatura infantil",
        pages: 96,
        isbn: "978-84-376-0494-8"
    },
    {
        title: "Crónica de una muerte anunciada",
        author: "Gabriel García Márquez",
        year: 1981,
        genre: "Realismo mágico",
        pages: 122,
        isbn: "978-84-376-0494-9"
    }
];

// Inicializar el array con objetos Book
sampleBooksData.forEach(bookData => {
    const book = new Book(nextId++, bookData.title, bookData.author, bookData.year, bookData.genre, bookData.pages, bookData.isbn);
    books.push(book);
});

// GET /books?id=5 - Obtiene los datos del libro cuyo id coincide con el pasado por parámetro
app.get('/books', (req, res) => {
    const { id } = req.query;
    
    if (id) {
        console.log(`🔍 GET /books?id=${id} - Buscando libro específico`);
        
        const book = books.find(b => b.id === parseInt(id));
        
        if (!book) {
            console.log(`❌ Libro con ID ${id} no encontrado`);
            return res.status(404).json({
                ok: false,
                message: `Libro con ID ${id} no encontrado`,
                data: null
            });
        }
        
        console.log(`📖 Libro encontrado: ${book.title}`);
        return res.status(200).json({
            ok: true,
            message: 'Libro encontrado',
            data: book
        });
    }
    
    // Si no hay parámetro id, devolver toda la lista
    console.log(`📚 GET /books - Obteniendo toda la lista de libros`);
    res.status(200).json({
        ok: true,
        message: 'Lista completa de libros',
        data: books,
        total: books.length
    });
});

// POST /books - Añade un nuevo libro en la lista de libros
app.post('/books', (req, res) => {
    console.log('📝 POST /books - Añadiendo nuevo libro a la lista');
    console.log('Datos recibidos:', req.body);
    
    const { title, author, year, genre, pages, isbn } = req.body;
    
    // Validación
    if (!title || !author || !year) {
        return res.status(400).json({
            ok: false,
            message: 'Campos obligatorios: title, author, year'
        });
    }
    
    const newBook = new Book(nextId++, title, author, year, genre, pages, isbn);
    books.push(newBook);
    
    console.log(`✅ Libro añadido a la lista: ${newBook.title} (ID: ${newBook.id})`);
    res.status(201).json({
        ok: true,
        message: 'Libro añadido exitosamente a la lista',
        data: newBook,
        totalBooks: books.length
    });
});

// PUT /books - Modifica los datos de un libro cuyo id coincide con el pasado por parámetro
app.put('/books', (req, res) => {
    const { id } = req.query;
    
    if (!id) {
        return res.status(400).json({
            ok: false,
            message: 'Se requiere el parámetro id en la URL: /books?id=X'
        });
    }
    
    console.log(`✏️ PUT /books?id=${id} - Modificando libro específico`);
    
    const bookIndex = books.findIndex(book => book.id === parseInt(id));
    
    if (bookIndex === -1) {
        console.log(`❌ Libro con ID ${id} no encontrado para modificar`);
        return res.status(404).json({
            ok: false,
            message: `Libro con ID ${id} no encontrado`,
            data: null
        });
    }
    
    const book = books[bookIndex];
    const oldTitle = book.title;
    book.update(req.body);
    
    console.log(`✅ Libro modificado: ${oldTitle} -> ${book.title}`);
    res.status(200).json({
        ok: true,
        message: 'Libro modificado exitosamente',
        data: book
    });
});

// DEL /books - Elimina el libro de la lista cuyo id coincida con el pasado por parámetro
app.delete('/books', (req, res) => {
    const { id } = req.query;
    
    if (!id) {
        return res.status(400).json({
            ok: false,
            message: 'Se requiere el parámetro id en la URL: /books?id=X'
        });
    }
    
    console.log(`🗑️ DELETE /books?id=${id} - Eliminando libro de la lista`);
    
    const bookIndex = books.findIndex(book => book.id === parseInt(id));
    
    if (bookIndex === -1) {
        console.log(`❌ Libro con ID ${id} no encontrado para eliminar`);
        return res.status(404).json({
            ok: false,
            message: `Libro con ID ${id} no encontrado`,
            data: null
        });
    }
    
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    console.log(`🗑️ Libro eliminado de la lista: ${deletedBook.title} (ID: ${deletedBook.id})`);
    res.status(200).json({
        ok: true,
        message: 'Libro eliminado exitosamente de la lista',
        data: deletedBook,
        remainingBooks: books.length
    });
});

// Middleware para rutas no encontradas
app.use((req, res) => {
    console.log(`❌ Ruta no encontrada: ${req.method} ${req.url}`);
    res.status(404).json({
        ok: false,
        message: 'Endpoint no encontrado',
        availableEndpoints: {
            'GET /books': 'Obtener toda la lista de libros',
            'GET /books?id=X': 'Obtener libro específico por ID',
            'POST /books': 'Añadir nuevo libro a la lista',
            'PUT /books?id=X': 'Modificar libro específico por ID',
            'DELETE /books?id=X': 'Eliminar libro específico por ID de la lista'
        }
    });
});

// Iniciar servidor
app.listen(port, () => {
    console.log('📚 ========================================');
    console.log('🌟 API REST BOOKS ARRAY - RETO 3 INICIADO');
    console.log('📚 ========================================');
    console.log(`🚀 Servidor corriendo en: http://localhost:${port}`);
    console.log('📋 Endpoints con parámetros disponibles:');
    console.log('   GET    /books         - Obtener toda la lista');
    console.log('   GET    /books?id=X    - Obtener libro específico');
    console.log('   POST   /books         - Añadir libro a la lista');
    console.log('   PUT    /books?id=X    - Modificar libro por ID');
    console.log('   DELETE /books?id=X    - Eliminar libro por ID');
    console.log('📚 ========================================');
    console.log(`📖 Libros precargados en la lista: ${books.length}`);
    console.log('🔧 CORS habilitado para frontend');
    console.log('🎯 Usando parámetros de consulta (query parameters)');
    console.log('📚 ========================================\n');
});