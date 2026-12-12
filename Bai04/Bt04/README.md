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

![Hình 4.4.1](images/4_4_1.png)

### Nhập thông tin và điểm sinh viên

![Hình 4.4.2](images/4_4_2.png)

### Kết quả tính điểm

![Hình 4.4.3](images/4_4_3.png)

### Kiểm tra dữ liệu không hợp lệ

![Hình 4.4.4](images/4_4_4.png)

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

![Hình 4.4.5](images/4_4_5.png)

**Link Hosting:** https://bai04-bt04-0770.onrender.com/

## 5. Kết luận

Hoàn thành ứng dụng tính điểm học tập bằng Express và Pug, sử dụng POST để tiếp nhận dữ liệu, kiểm tra đầu vào, tính điểm trung bình, xếp loại và xử lý lỗi. Đồng thời thực hiện quản lý mã nguồn trên GitHub và triển khai ứng dụng trên hosting.
