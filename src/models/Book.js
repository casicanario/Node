class Book {
    constructor(id, title, author, year, genre, pages, isbn) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
        this.genre = genre;
        this.pages = pages;
        this.isbn = isbn;
        this.createdAt = new Date().toISOString();
        this.updatedAt = new Date().toISOString();
    }

    // Método para actualizar el libro
    update(updateData) {
        Object.keys(updateData).forEach(key => {
            if (key !== 'id' && key !== 'createdAt') {
                this[key] = updateData[key];
            }
        });
        this.updatedAt = new Date().toISOString();
    }

    // Método para obtener información básica del libro
    getInfo() {
        return {
            id: this.id,
            title: this.title,
            author: this.author,
            year: this.year
        };
    }

    // Método para validar los datos del libro
    static validate(bookData) {
        const errors = [];
        
        if (!bookData.title || bookData.title.trim().length === 0) {
            errors.push('El título es obligatorio');
        }
        
        if (!bookData.author || bookData.author.trim().length === 0) {
            errors.push('El autor es obligatorio');
        }
        
        if (bookData.year && (bookData.year < 1000 || bookData.year > new Date().getFullYear())) {
            errors.push('El año debe ser válido');
        }
        
        if (bookData.pages && bookData.pages <= 0) {
            errors.push('El número de páginas debe ser mayor a 0');
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // Método para crear un libro desde datos JSON
    static fromJSON(data) {
        return new Book(
            data.id,
            data.title,
            data.author,
            data.year,
            data.genre,
            data.pages,
            data.isbn
        );
    }
}

module.exports = Book;