
const bookModel = require('../models/bookModel');

function getBooks(req, res, next) {
    try {
        const keyword = req.query.keyword || '';
        const books = bookModel.getAllBooks(keyword);

        res.render('books/index', {
            title: 'Quản lý thư viện',
            books,
            keyword
        });
    } catch (error) {
        next(error);
    }
}

function getBookDetail(req, res, next) {
    try {
        const book = bookModel.getBookById(req.params.id);

        if (!book) {
            return res.status(404).render('404', {
                title: 'Không tìm thấy sách',
                message: 'Quyển sách bạn đang tìm không tồn tại.'
            });
        }

        res.render('books/detail', {
            title: 'Chi tiết sách',
            book
        });
    } catch (error) {
        next(error);
    }
}

function showAddForm(req, res) {
    res.render('books/form', {
        title: 'Thêm sách',
        heading: 'Thêm sách mới',
        book: {},
        action: '/books',
        buttonText: 'Thêm sách'
    });
}

function createBook(req, res, next) {
    try {
        const validationError = validateBook(req.body);

        if (validationError) {
            return res.status(400).render('books/form', {
                title: 'Thêm sách',
                heading: 'Thêm sách mới',
                book: req.body,
                action: '/books',
                buttonText: 'Thêm sách',
                error: validationError
            });
        }

        bookModel.addBook(getBookData(req.body));

        res.redirect('/books');
    } catch (error) {
        next(error);
    }
}

function showEditForm(req, res, next) {
    try {
        const book = bookModel.getBookById(req.params.id);

        if (!book) {
            return res.status(404).render('404', {
                title: 'Không tìm thấy sách',
                message: 'Không tìm thấy quyển sách cần chỉnh sửa.'
            });
        }

        res.render('books/form', {
            title: 'Cập nhật sách',
            heading: 'Cập nhật thông tin sách',
            book,
            action: `/books/${book.id}/edit`,
            buttonText: 'Lưu thay đổi'
        });
    } catch (error) {
        next(error);
    }
}

function updateBook(req, res, next) {
    try {
        const book = bookModel.getBookById(req.params.id);

        if (!book) {
            return res.status(404).render('404', {
                title: 'Không tìm thấy sách',
                message: 'Không tìm thấy quyển sách cần cập nhật.'
            });
        }

        const validationError = validateBook(req.body);

        if (validationError) {
            return res.status(400).render('books/form', {
                title: 'Cập nhật sách',
                heading: 'Cập nhật thông tin sách',
                book: { ...req.body, id: book.id },
                action: `/books/${book.id}/edit`,
                buttonText: 'Lưu thay đổi',
                error: validationError
            });
        }

        bookModel.updateBook(req.params.id, getBookData(req.body));

        res.redirect(`/books/${req.params.id}`);
    } catch (error) {
        next(error);
    }
}

function removeBook(req, res, next) {
    try {
        const deleted = bookModel.deleteBook(req.params.id);

        if (!deleted) {
            return res.status(404).render('404', {
                title: 'Không tìm thấy sách',
                message: 'Không tìm thấy quyển sách cần xóa.'
            });
        }

        res.redirect('/books');
    } catch (error) {
        next(error);
    }
}

function getBookData(body) {
    return {
        title: body.title.trim(),
        author: body.author.trim(),
        category: body.category.trim(),
        year: Number(body.year),
        quantity: Number(body.quantity),
        description: (body.description || '').trim()
    };
}

function validateBook(body) {
    const { title, author, category, year, quantity } = body;
    const currentYear = new Date().getFullYear();

    if (!title?.trim() || !author?.trim() || !category?.trim()) {
        return 'Tên sách, tác giả và thể loại không được để trống.';
    }

    if (
        !Number.isInteger(Number(year)) ||
        Number(year) < 1 ||
        Number(year) > currentYear
    ) {
        return 'Năm xuất bản không hợp lệ.';
    }

    if (
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) < 0
    ) {
        return 'Số lượng phải là số nguyên không âm.';
    }

    return null;
}

module.exports = {
    getBooks,
    getBookDetail,
    showAddForm,
    createBook,
    showEditForm,
    updateBook,
    removeBook
};
