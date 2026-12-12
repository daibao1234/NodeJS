
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/books.json');

function readBooks() {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
}

function saveBooks(books) {
    fs.writeFileSync(dataPath, JSON.stringify(books, null, 2), 'utf8');
}

function getAllBooks(keyword = '') {
    const books = readBooks();
    const search = keyword.trim().toLowerCase();

    if (!search) return books;

    return books.filter(book =>
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search) ||
        book.category.toLowerCase().includes(search)
    );
}

function getBookById(id) {
    return readBooks().find(book => book.id === Number(id));
}

function addBook(data) {
    const books = readBooks();

    const newBook = {
        id: books.length
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        ...data
    };

    books.push(newBook);
    saveBooks(books);

    return newBook;
}

function updateBook(id, data) {
    const books = readBooks();
    const index = books.findIndex(book => book.id === Number(id));

    if (index === -1) return null;

    books[index] = {
        ...books[index],
        ...data,
        id: Number(id)
    };

    saveBooks(books);

    return books[index];
}

function deleteBook(id) {
    const books = readBooks();
    const index = books.findIndex(book => book.id === Number(id));

    if (index === -1) return false;

    books.splice(index, 1);
    saveBooks(books);

    return true;
}

module.exports = {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
};
