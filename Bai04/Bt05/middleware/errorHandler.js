
function notFoundHandler(req, res) {
    res.status(404).render('404', {
        title: 'Không tìm thấy trang',
        message: 'Đường dẫn bạn truy cập không tồn tại.'
    });
}

function errorHandler(err, req, res, next) {
    console.error(err.stack);

    res.status(500).render('500', {
        title: 'Lỗi máy chủ',
        message: 'Đã xảy ra lỗi trong quá trình xử lý. Vui lòng thử lại sau.'
    });
}

module.exports = {
    notFoundHandler,
    errorHandler
};
