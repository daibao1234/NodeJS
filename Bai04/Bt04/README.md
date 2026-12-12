# Bài 04. Xây dựng ứng dụng tính điểm học tập

## 1. Giới thiệu

Xây dựng ứng dụng tính điểm học tập bằng Node.js, Express Framework và Pug.

Chức năng:
- Nhập họ tên và ba cột điểm.
- Tiếp nhận dữ liệu bằng phương thức POST.
- Kiểm tra dữ liệu đầu vào.
- Tính điểm trung bình theo trọng số 20%, 30%, 50%.
- Hiển thị điểm trung bình và xếp loại.
- Sử dụng Middleware xử lý lỗi.

## 2. Hướng dẫn chạy chương trình (localhost)

Mở Terminal tại thư mục `Bt04` và thực hiện:

**Cài đặt thư viện:**
```bash
npm install
```

**Khởi chạy ứng dụng:**
```bash
npm start
```

Truy cập: http://localhost:3000/

## 3. Hình ảnh kết quả trên localhost

### Giao diện trang chủ
![Trang chủ](images/trang-chu.png)

### Nhập thông tin và điểm sinh viên
![Nhập điểm](images/nhap-diem.png)

### Kết quả tính điểm
![Kết quả](images/ket-qua.png)

### Kiểm tra dữ liệu không hợp lệ
![Kiểm tra lỗi](images/kiem-tra-loi.png)

## 4. Triển khai ứng dụng trên hosting

Sử dụng Render để triển khai ứng dụng từ GitHub.

Các bước thực hiện:
1. Đưa mã nguồn lên GitHub.
2. Truy cập https://render.com/
3. Tạo Web Service và kết nối repository GitHub.
4. Cấu hình:
   - Root Directory: `Bai04/Bt04`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Nhấn Deploy Web Service và kiểm tra ứng dụng.

### Hình ảnh ứng dụng trên hosting
![Hosting](images/hosting.png)

**Link GitHub:** Dán link repository tại đây.

**Link Hosting:** Dán link Render tại đây.

## 5. Kết luận

Hoàn thành ứng dụng tính điểm học tập bằng Express và Pug, sử dụng POST để tiếp nhận dữ liệu, kiểm tra đầu vào, tính điểm trung bình, xếp loại và xử lý lỗi. Đồng thời thực hiện quản lý mã nguồn trên GitHub và triển khai ứng dụng trên hosting.