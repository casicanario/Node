<<<<<<< HEAD
const fs = require('fs').promises;

async function crearPersona() {
    try {
        // Crear objeto con propiedades
        const persona = {
            name: "Juan",
            surname: "Pérez",
            age: 25
        };

        // Guardar en archivo JSON usando promesas
        await fs.writeFile('persona.json', JSON.stringify(persona, null, 2));
        console.log('Archivo persona.json creado exitosamente');

        // Leer y mostrar el archivo usando promesas
        const data = await fs.readFile('persona.json', 'utf8');
        const objetoLeido = JSON.parse(data);
        console.log('Objeto leído:', objetoLeido);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

// Ejecutar la función
crearPersona();
=======
const express = require('express');
const cors = require('cors');
const Book = require('./src/models/Book');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos en memoria
let books = [];
let nextId = 1;

// Datos de ejemplo
const sampleBooks = [
    {
        title: "Cien años de soledad",
        author: "Gabriel García Márquez",
        year: 1967,
        genre: "Realismo mágico",
        pages: 432,
        isbn: "978-0-06-088328-7"
    },
    {
        title: "Don Quijote de la Mancha",
        author: "Miguel de Cervantes",
        year: 1605,
        genre: "Novela",
        pages: 863,
        isbn: "978-84-376-0494-7"
    },
    {
        title: "1984",
        author: "George Orwell",
        year: 1949,
        genre: "Distopía",
        pages: 328,
        isbn: "978-0-452-28423-4"
    }
];

// Inicializar datos
sampleBooks.forEach(bookData => {
    const book = new Book(nextId++, bookData.title, bookData.author, bookData.year, bookData.genre, bookData.pages, bookData.isbn);
    books.push(book);
});

// Middleware para logging
app.use((req, res, next) => {
    console.log(`🔍 ${req.method} ${req.url} - ${new Date().toISOString()}`);
    if (Object.keys(req.body).length > 0) {
        console.log('📦 Body:', JSON.stringify(req.body, null, 2));
    }
    next();
});

// GET /book - Obtiene todos los libros
app.get('/book', (req, res) => {
    console.log(`📚 Obteniendo todos los libros. Total: ${books.length}`);
    res.status(200).json({
        ok: true,
        message: 'Libros obtenidos exitosamente',
        data: books,
        total: books.length
    });
});

// GET /book/:id - Obtiene un libro específico
app.get('/book/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    
    if (!book) {
        console.log(`❌ Libro con ID ${id} no encontrado`);
        return res.status(404).json({
            ok: false,
            message: 'Libro no encontrado',
            data: null
        });
    }
    
    console.log(`📖 Libro encontrado: ${book.title}`);
    res.status(200).json({
        ok: true,
        message: 'Libro encontrado',
        data: book
    });
});

// POST /book - Crea un nuevo libro
app.post('/book', (req, res) => {
    console.log('📝 Creando nuevo libro');
    
    const validation = Book.validate(req.body);
    if (!validation.isValid) {
        console.log('❌ Datos inválidos:', validation.errors);
        return res.status(400).json({
            ok: false,
            message: 'Datos inválidos',
            errors: validation.errors
        });
    }
    
    const bookData = req.body;
    const newBook = new Book(
        nextId++,
        bookData.title,
        bookData.author,
        bookData.year,
        bookData.genre,
        bookData.pages,
        bookData.isbn
    );
    
    books.push(newBook);
    
    console.log(`✅ Libro creado: ${newBook.title} (ID: ${newBook.id})`);
    res.status(201).json({
        ok: true,
        message: 'Libro creado exitosamente',
        data: newBook
    });
});

// PUT /book/:id - Modifica un libro existente
app.put('/book/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
        console.log(`❌ Libro con ID ${id} no encontrado para modificar`);
        return res.status(404).json({
            ok: false,
            message: 'Libro no encontrado',
            data: null
        });
    }
    
    const validation = Book.validate(req.body);
    if (!validation.isValid) {
        console.log('❌ Datos inválidos para actualización:', validation.errors);
        return res.status(400).json({
            ok: false,
            message: 'Datos inválidos',
            errors: validation.errors
        });
    }
    
    const book = books[bookIndex];
    const oldTitle = book.title;
    book.update(req.body);
    
    console.log(`✏️ Libro actualizado: ${oldTitle} -> ${book.title}`);
    res.status(200).json({
        ok: true,
        message: 'Libro actualizado exitosamente',
        data: book
    });
});

// DELETE /book/:id - Elimina un libro
app.delete('/book/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
        console.log(`❌ Libro con ID ${id} no encontrado para eliminar`);
        return res.status(404).json({
            ok: false,
            message: 'Libro no encontrado',
            data: null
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

// Manejo de rutas no encontradas
app.use((req, res) => {
    console.log(`❌ Ruta no encontrada: ${req.method} ${req.url}`);
    res.status(404).json({
        ok: false,
        message: 'Endpoint no encontrado',
        availableEndpoints: {
            'GET /book': 'Obtener todos los libros',
            'GET /book/:id': 'Obtener un libro específico',
            'POST /book': 'Crear un nuevo libro',
            'PUT /book/:id': 'Actualizar un libro',
            'DELETE /book/:id': 'Eliminar un libro'
        }
    });
});

// Iniciar servidor
app.listen(port, () => {
    console.log('📚 =======================================');
    console.log('🌟 API REST BOOKS - SERVIDOR INICIADO');
    console.log('📚 =======================================');
    console.log(`🚀 Servidor corriendo en: http://localhost:${port}`);
    console.log('📋 Endpoints disponibles:');
    console.log('   GET    /book        - Obtener todos los libros');
    console.log('   GET    /book/:id    - Obtener libro específico');
    console.log('   POST   /book        - Crear nuevo libro');
    console.log('   PUT    /book/:id    - Actualizar libro');
    console.log('   DELETE /book/:id    - Eliminar libro');
    console.log('📚 =======================================');
    console.log(`📖 Libros precargados: ${books.length}`);
    console.log('🔧 CORS habilitado para frontend');
    console.log('🧪 Listo para probar con Postman!');
    console.log('📚 =======================================\n');
});
>>>>>>> dia3
