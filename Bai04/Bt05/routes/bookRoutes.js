
const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');

router.get('/', bookController.getBooks);
router.get('/add', bookController.showAddForm);
router.post('/', bookController.createBook);

router.get('/:id/edit', bookController.showEditForm);
router.post('/:id/edit', bookController.updateBook);

router.post('/:id/delete', bookController.removeBook);
router.get('/:id', bookController.getBookDetail);

module.exports = router;
