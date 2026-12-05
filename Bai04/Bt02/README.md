# BÀI 4 – XÂY DỰNG WEB VỚI EXPRESS FRAMEWORK
## BÀI TẬP 02: WEBSITE TRA CỨU SẢN PHẨM

# PHẦN 1. MÔ TẢ CÁC LỆNH THỰC HIỆN VÀ KẾT QUẢ CHẠY TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt02/
        ├── app.js
        ├── package.json
        ├── README.md
        ├── models/
        ├── controllers/
        ├── routes/
        ├── views/
        └── public/
            └── css/
```

## 2. Các lệnh thực hiện

**Bước 1: Di chuyển vào thư mục dự án**

```bash
cd NodeJS/Bai04/Bt02
```

**Bước 2: Khởi tạo dự án Node.js**

```bash
npm init -y
```

**Bước 3: Cài đặt Express**

```bash
npm install express
```

**Bước 4: Chạy chương trình**

```bash
npm start
```

**Bước 5: Truy cập website**

http://localhost:3000

## 3. Các chức năng chính

- Tạo mảng dữ liệu ít nhất 10 sản phẩm gồm mã, tên, giá và danh mục.
- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm tại `/products/:id`.
- Tìm kiếm sản phẩm theo tên tại `/search?name=...`.
- Lọc sản phẩm theo giá tại `/filter?maxPrice=...`.
- Xử lý trường hợp không tìm thấy sản phẩm.

## 4. Kết quả chạy trên máy cá nhân

Các hình ảnh minh chứng cần có:

| STT | Nội dung hình ảnh |
|---|---|
| 01 | Khởi tạo dự án Node.js |
| 02 | Cài đặt Express |
| 03 | Chạy Server thành công |
| 04 | Giao diện danh sách sản phẩm |
| 05 | Giao diện chi tiết sản phẩm |
| 06 | Chức năng tìm kiếm sản phẩm |
| 07 | Chức năng lọc sản phẩm theo giá |
| 08 | Thông báo không tìm thấy sản phẩm |

# PHẦN 2. MÔ TẢ CÁCH TRIỂN KHAI TRÊN FREE HOST VÀ ĐƯỜNG LINK ỨNG DỤNG ĐÃ TRIỂN KHAI THÀNH CÔNG

## 1. Nền tảng triển khai

Sử dụng Render (Free Host) để triển khai website trực tuyến.

## 2. Các bước triển khai

- Bước 1: Đưa mã nguồn dự án Bt02 lên GitHub.
- Bước 2: Truy cập https://render.com và đăng nhập.
- Bước 3: Chọn New → Web Service.
- Bước 4: Kết nối repository GitHub chứa dự án Bt02.
- Bước 5: Cấu hình thông tin triển khai:

| Thành phần | Giá trị |
|---|---|
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

- Bước 6: Nhấn Deploy Web Service.
- Bước 7: Chờ Render cài đặt và triển khai ứng dụng.
- Bước 8: Sau khi triển khai thành công, truy cập đường link Render để kiểm tra website.

## 3. Đường link ứng dụng

- **GitHub:** DÁN LINK REPOSITORY BT02 TẠI ĐÂY
- **Render:** DÁN LINK WEBSITE ĐÃ TRIỂN KHAI TẠI ĐÂY

## 4. Kết quả triển khai

- Nền tảng triển khai: Render.
- Ngôn ngữ và môi trường: Node.js, Express.
- Trạng thái: Deployed.

Các hình ảnh minh chứng cần có:

| STT | Nội dung hình ảnh |
|---|---|
| 09 | Repository Bt02 trên GitHub |
| 10 | Cấu hình Web Service trên Render |
| 11 | Trạng thái Deploy thành công |
| 12 | Giao diện website chạy trên Render |

# KẾT LUẬN

Qua bài thực hành, em đã biết cách sử dụng Node.js và Express Framework để xây dựng website tra cứu sản phẩm. Em đã thực hiện được các chức năng hiển thị danh sách, xem chi tiết, tìm kiếm và lọc sản phẩm theo giá. Ngoài ra, em đã biết cách quản lý mã nguồn bằng GitHub và triển khai website lên nền tảng Render Free Host.
