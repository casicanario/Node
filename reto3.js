<<<<<<< HEAD
const readline = require('readline');
const fs = require('fs').promises;

// Función para hacer una pregunta usando promesas
function pregunta(pregunta) {
    const question = new Promise((resolve, reject) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        rl.question(pregunta, (respuesta) => {
            resolve(respuesta);
            rl.close();
        });
    });
    return question;
}

async function crearUsuario() {
    try {
        // Solicitar datos al usuario usando async/await
        const name = await pregunta('Ingresa tu nombre: ');
        const surname = await pregunta('Ingresa tu apellido: ');
        const age = await pregunta('Ingresa tu edad: ');

        // Crear objeto con los datos
        const usuario = {
            name: name,
            surname: surname,
            age: parseInt(age)
        };

        // Guardar en archivo JSON usando promesas
        await fs.writeFile('usuario.json', JSON.stringify(usuario, null, 2));
        console.log('Archivo usuario.json creado exitosamente');

        // Leer y mostrar usando promesas
        const data = await fs.readFile('usuario.json', 'utf8');
        const objetoLeido = JSON.parse(data);
        console.log('Objeto creado:', objetoLeido);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

// Ejecutar la función
crearUsuario();
=======
const express = require('express');
const cors = require('cors');
const Book = require('./src/models/Book');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let booksArray = [];
let nextId = 1;

const sampleBooksData = [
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

console.log('📚 Inicializando array de libros...');
sampleBooksData.forEach(bookData => {
    const book = new Book(nextId++, bookData.title, bookData.author, bookData.year, bookData.genre, bookData.pages, bookData.isbn);
    booksArray.push(book);
    console.log(`📖 Agregado: ${book.title} (ID: ${book.id})`);
});

app.use((req, res, next) => {
    console.log(`🔍 ${req.method} ${req.url} - ${new Date().toISOString()}`);
    if (Object.keys(req.query).length > 0) {
        console.log('❓ Query:', req.query);
    }
    next();
});

// GET /books?id=5 - Obtiene libro por parámetro ID
app.get('/books', (req, res) => {
    const { id } = req.query;
    
    if (id) {
        const bookId = parseInt(id);
        const book = booksArray.find(b => b.id === bookId);
        
        if (!book) {
            return res.status(404).json({
                ok: false,
                message: `Libro con ID ${bookId} no encontrado`,
                data: null
            });
        }
        
        console.log(`📖 Libro encontrado: ${book.title}`);
        return res.status(200).json({
            ok: true,
            message: `Libro con ID ${bookId} encontrado`,
            data: book
        });
    }
    
    console.log(`📚 Obteniendo todos los libros. Total: ${booksArray.length}`);
    res.status(200).json({
        ok: true,
        message: 'Todos los libros obtenidos',
        data: booksArray,
        total: booksArray.length
    });
});

// POST /books - Añade nuevo libro
app.post('/books', (req, res) => {
    console.log('📝 Añadiendo nuevo libro');
    
    const validation = Book.validate(req.body);
    if (!validation.isValid) {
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
    
    booksArray.push(newBook);
    console.log(`✅ Libro añadido: ${newBook.title}`);
    
    res.status(201).json({
        ok: true,
        message: 'Libro añadido exitosamente',
        data: newBook,
        arraySize: booksArray.length
    });
});

// PUT /books?id=X - Modifica libro
app.put('/books', (req, res) => {
    const { id } = req.query;
    
    if (!id) {
        return res.status(400).json({
            ok: false,
            message: 'Parámetro ID requerido',
            example: 'PUT /books?id=1'
        });
    }
    
    const bookId = parseInt(id);
    const bookIndex = booksArray.findIndex(b => b.id === bookId);
    
    if (bookIndex === -1) {
        return res.status(404).json({
            ok: false,
            message: `Libro con ID ${bookId} no encontrado`
        });
    }
    
    const validation = Book.validate(req.body);
    if (!validation.isValid) {
        return res.status(400).json({
            ok: false,
            message: 'Datos inválidos',
            errors: validation.errors
        });
    }
    
    const book = booksArray[bookIndex];
    book.update(req.body);
    
    console.log(`✏️ Libro actualizado: ${book.title}`);
    res.status(200).json({
        ok: true,
        message: 'Libro actualizado exitosamente',
        data: book
    });
});

// DELETE /books?id=X - Elimina libro
app.delete('/books', (req, res) => {
    const { id } = req.query;
    
    if (!id) {
        return res.status(400).json({
            ok: false,
            message: 'Parámetro ID requerido',
            example: 'DELETE /books?id=1'
        });
    }
    
    const bookId = parseInt(id);
    const bookIndex = booksArray.findIndex(b => b.id === bookId);
    
    if (bookIndex === -1) {
        return res.status(404).json({
            ok: false,
            message: `Libro con ID ${bookId} no encontrado`
        });
    }
    
    const deletedBook = booksArray.splice(bookIndex, 1)[0];
    
    console.log(`🗑️ Libro eliminado: ${deletedBook.title}`);
    res.status(200).json({
        ok: true,
        message: 'Libro eliminado exitosamente',
        data: deletedBook,
        remainingBooks: booksArray.length
    });
});

app.use((req, res) => {
    res.status(404).json({
        ok: false,
        message: 'Endpoint no encontrado',
        availableEndpoints: {
            'GET /books?id=X': 'Obtener libro por ID',
            'GET /books': 'Obtener todos los libros',
            'POST /books': 'Añadir nuevo libro',
            'PUT /books?id=X': 'Modificar libro',
            'DELETE /books?id=X': 'Eliminar libro'
        }
    });
});

app.listen(port, () => {
    console.log('📚 =======================================');
    console.log('🌟 API REST BOOKS ARRAY - RETO 3');
    console.log('📚 =======================================');
    console.log(`🚀 Servidor: http://localhost:${port}`);
    console.log('📋 Endpoints:');
    console.log('   GET    /books?id=X - Libro por ID');
    console.log('   GET    /books      - Todos los libros');
    console.log('   POST   /books      - Añadir libro');
    console.log('   PUT    /books?id=X - Modificar libro');
    console.log('   DELETE /books?id=X - Eliminar libro');
    console.log(`📖 Libros en array: ${booksArray.length}`);
    console.log('📚 =======================================');
});
>>>>>>> dia3
