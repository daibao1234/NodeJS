# BÀI 4 – XÂY DỰNG WEB VỚI EXPRESS FRAMEWORK
## Bài tập 02: Website quản lý và tra cứu sản phẩm

## PHẦN 1. MÔ TẢ CÁC LỆNH THỰC HIỆN VÀ KẾT QUẢ CHẠY TRÊN MÁY CÁ NHÂN (LOCALHOST)

Các lệnh thực hiện

**Bước 1: Di chuyển vào thư mục Bt02**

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
node app.js
```

Hoặc sử dụng:

```bash
npm start
```

**Bước 5: Truy cập website**

```text
http://localhost:3000
```

Các chức năng của website

- Hiển thị danh sách sản phẩm tại trang danh sách.
- Xem chi tiết sản phẩm tại đường dẫn `/products/:id`.
- Tìm kiếm sản phẩm theo tên tại `/search?name=...`.
- Lọc sản phẩm theo giá tại `/filter?maxPrice=...`.
- Xử lý trường hợp không tìm thấy sản phẩm bằng thông báo phù hợp.

Kết quả chạy chương trình

Cài đặt Express 

![Cài đặt Express](images/4.2%20caidat%20express.png)

Chạy server thành công


Hiển thị danh sách sản phẩm


Xem chi tiết sản phẩm


Tìm kiếm sản phẩm theo tên


Lọc sản phẩm theo giá


Thông báo khi không tìm thấy sản phẩm



## PHẦN 2. MÔ TẢ CÁCH TRIỂN KHAI TRÊN FREE HOST VÀ ĐƯỜNG LINK ỨNG DỤNG

### 1. Nền tảng triển khai

Sử dụng nền tảng Render để triển khai website miễn phí (Free Host).

Website được lưu trữ mã nguồn trên GitHub và kết nối với Render để triển khai trực tuyến.

### 2. Các bước triển khai

**Bước 1:** Đưa mã nguồn dự án Bt02 lên GitHub.

**Bước 2:** Truy cập https://render.com và đăng nhập tài khoản.

**Bước 3:** Chọn New → Web Service.

**Bước 4:** Kết nối repository GitHub chứa mã nguồn Bt02.

**Bước 5:** Cấu hình thông tin triển khai:

- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Instance Type: Free

**Bước 6:** Nhấn Deploy Web Service và chờ Render triển khai ứng dụng.

**Bước 7:** Sau khi triển khai thành công, Render cung cấp đường link website có dạng:

```text
https://ten-du-an.onrender.com
```

Truy cập đường link để kiểm tra các chức năng của website.

### 3. Kết quả triển khai

- Trạng thái triển khai: Deployed.
- Nền tảng: Render.
- Mã nguồn: GitHub.

**Link GitHub:** Dán link repository Bt02 tại đây.

**Link website Render:** Dán link ứng dụng đã triển khai thành công tại đây.

### 4. Hình ảnh minh chứng

| STT | Hình ảnh | Nội dung |
|---|---|---|
| 1 | Screenshot 09 | Repository Bt02 trên GitHub |
| 2 | Screenshot 10 | Cấu hình Web Service trên Render |
| 3 | Screenshot 11 | Trạng thái Deploy thành công |
| 4 | Screenshot 12 | Giao diện website chạy trên Render |
