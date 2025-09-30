import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre?: string;
  pages?: number;
  isbn?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private books: Book[] = [
    {
      id: 1,
      title: "1984",
      author: "George Orwell",
      year: 1949,
      genre: "Distopía",
      pages: 328,
      isbn: "978-0-452-28423-4"
    },
    {
      id: 2,
      title: "El principito",
      author: "Antoine de Saint-Exupéry",
      year: 1943,
      genre: "Literatura infantil",
      pages: 96,
      isbn: "978-84-376-0494-8"
    },
    {
      id: 3,
      title: "Cien años de soledad",
      author: "Gabriel García Márquez",
      year: 1967,
      genre: "Realismo mágico",
      pages: 432,
      isbn: "978-0-06-088328-7"
    }
  ];

  private nextId = 4;
  private booksSubject = new BehaviorSubject<Book[]>(this.books);
  
  // getAll(): Observable<Object>. Devuelve la llamada al endpoint GET "/books"
  getAll(): Observable<Object> {
    // Simula llamada HTTP al endpoint GET "/books"
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({
          ok: true,
          message: 'Libros obtenidos exitosamente',
          data: this.books,
          total: this.books.length
        });
        observer.complete();
      }, 100);
    });
  }

  // getOne(id, booknumber): Observable<Object>. Devuelve la llamada al endpoint GET "/books?id"
  getOne(id: number, booknumber?: number): Observable<Object> {
    // Simula llamada HTTP al endpoint GET "/books?id"
    return new Observable(observer => {
      setTimeout(() => {
        const book = this.books.find(b => b.id === id);
        if (book) {
          observer.next({
            ok: true,
            message: 'Libro encontrado',
            data: book
          });
        } else {
          observer.next({
            ok: false,
            message: `Libro con ID ${id} no encontrado`,
            data: null
          });
        }
        observer.complete();
      }, 100);
    });
  }

  // add(book:Book): Observable<Object>. Devuelve la llamada al endpoint POST "/books"
  add(book: Book): Observable<Object> {
    // Simula llamada HTTP al endpoint POST "/books"
    return new Observable(observer => {
      setTimeout(() => {
        const newBook: Book = {
          ...book,
          id: this.nextId++
        };
        this.books.push(newBook);
        this.booksSubject.next([...this.books]);
        
        observer.next({
          ok: true,
          message: 'Libro creado exitosamente',
          data: newBook
        });
        observer.complete();
      }, 100);
    });
  }

  // edit(book:Book): Observable<Object>. Devuelve la llamada al endpoint PUT "/books"
  edit(book: Book): Observable<Object> {
    // Simula llamada HTTP al endpoint PUT "/books"
    return new Observable(observer => {
      setTimeout(() => {
        const index = this.books.findIndex(b => b.id === book.id);
        if (index !== -1) {
          this.books[index] = { ...book };
          this.booksSubject.next([...this.books]);
          
          observer.next({
            ok: true,
            message: 'Libro actualizado exitosamente',
            data: this.books[index]
          });
        } else {
          observer.next({
            ok: false,
            message: `Libro con ID ${book.id} no encontrado`,
            data: null
          });
        }
        observer.complete();
      }, 100);
    });
  }

  // delete(id_book:number): Observable<Object>. Devuelve la llamada al endpoint DELETE "/books"
  delete(id_book: number): Observable<Object> {
    // Simula llamada HTTP al endpoint DELETE "/books"
    return new Observable(observer => {
      setTimeout(() => {
        const index = this.books.findIndex(b => b.id === id_book);
        if (index !== -1) {
          const deletedBook = this.books.splice(index, 1)[0];
          this.booksSubject.next([...this.books]);
          
          observer.next({
            ok: true,
            message: 'Libro eliminado exitosamente',
            data: deletedBook
          });
        } else {
          observer.next({
            ok: false,
            message: `Libro con ID ${id_book} no encontrado`,
            data: null
          });
        }
        observer.complete();
      }, 100);
    });
  }

  // Funcionalidades adicionales para uso del servicio libroService

  // agregar: Añade un libro al array
  agregar(book: Omit<Book, 'id'>): Book {
    const newBook: Book = {
      ...book,
      id: this.nextId++
    };
    this.books.push(newBook);
    this.booksSubject.next([...this.books]);
    return newBook;
  }

  // eliminar: Elimina un libro por ID
  eliminar(id: number): boolean {
    const index = this.books.findIndex(b => b.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      this.booksSubject.next([...this.books]);
      return true;
    }
    return false;
  }

  // mostrarUno: Obtiene un libro por ID
  mostrarUno(id: number): Book | undefined {
    return this.books.find(b => b.id === id);
  }

  // mostrarTodos: Obtiene todos los libros
  mostrarTodos(): Book[] {
    return [...this.books];
  }

  // actualizar: Actualiza un libro existente
  actualizar(book: Book): Book | null {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index !== -1) {
      this.books[index] = { ...book };
      this.booksSubject.next([...this.books]);
      return this.books[index];
    }
    return null;
  }

  // Observable para suscribirse a cambios en la lista de libros
  getBooksObservable(): Observable<Book[]> {
    return this.booksSubject.asObservable();
  }
}