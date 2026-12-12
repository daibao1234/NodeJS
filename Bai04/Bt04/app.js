
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleString('vi-VN')}] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.render('index');
});

const kiemTraDuLieu = (req, res, next) => {
    const { hoTen, diemThuongXuyen, diemGiuaKy, diemCuoiKy } = req.body;

    if (!hoTen || !hoTen.trim()) {
        return res.status(400).render('error', {
            status: 400,
            message: 'Vui lòng nhập họ tên sinh viên.'
        });
    }

    const diem = [diemThuongXuyen, diemGiuaKy, diemCuoiKy];

    if (diem.some(value => value === undefined || value.trim() === '')) {
        return res.status(400).render('error', {
            status: 400,
            message: 'Vui lòng nhập đầy đủ các cột điểm.'
        });
    }

    const numbers = diem.map(Number);

    if (numbers.some(value => !Number.isFinite(value) || value < 0 || value > 10)) {
        return res.status(400).render('error', {
            status: 400,
            message: 'Điểm phải nằm trong khoảng từ 0 đến 10.'
        });
    }

    req.student = {
        hoTen: hoTen.trim(),
        diemThuongXuyen: numbers[0],
        diemGiuaKy: numbers[1],
        diemCuoiKy: numbers[2]
    };

    next();
};

app.post('/tinh-diem', kiemTraDuLieu, (req, res) => {
    const { hoTen, diemThuongXuyen, diemGiuaKy, diemCuoiKy } = req.student;

    const diemTrungBinh =
        diemThuongXuyen * 0.2 +
        diemGiuaKy * 0.3 +
        diemCuoiKy * 0.5;

    let xepLoai;

    if (diemTrungBinh >= 8) {
        xepLoai = 'Giỏi';
    } else if (diemTrungBinh >= 6.5) {
        xepLoai = 'Khá';
    } else if (diemTrungBinh >= 5) {
        xepLoai = 'Trung bình';
    } else {
        xepLoai = 'Yếu';
    }

    res.render('result', {
        hoTen,
        diemThuongXuyen,
        diemGiuaKy,
        diemCuoiKy,
        diemTrungBinh: diemTrungBinh.toFixed(2),
        xepLoai
    });
});

app.use((req, res) => {
    res.status(404).render('error', {
        status: 404,
        message: 'Đường dẫn bạn truy cập không tồn tại.'
    });
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(500).render('error', {
        status: 500,
        message: 'Máy chủ đang gặp sự cố.'
    });
});

app.listen(PORT, () => {
    console.log('');
    console.log('==========================================');
    console.log('       UNG DUNG TINH DIEM HOC TAP');
    console.log('==========================================');
    console.log('Trang Web dang chay tai:');
    console.log(`http://localhost:${PORT}`);
    console.log('==========================================');
    console.log('Nhan Ctrl + Click vao link de mo trinh duyet');
    console.log('Nhan Ctrl + C de dung Server');
    console.log('');
});
