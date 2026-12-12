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

<img width="1422" height="781" alt="4_4 1" src="https://github.com/user-attachments/assets/a11d4e12-91f4-4ebb-928a-8f90682373d8" />


### Nhập thông tin và điểm sinh viên

<img width="634" height="648" alt="4_4 2" src="https://github.com/user-attachments/assets/2ecb4596-32e9-4aff-901f-6262abc9552e" />


### Kết quả tính điểm

<img width="629" height="569" alt="4_4 3" src="https://github.com/user-attachments/assets/933c7c1b-8452-4f25-981e-afcf1a5cf47e" />


### Kiểm tra dữ liệu không hợp lệ


<img width="589" height="332" alt="4_4 4" src="https://github.com/user-attachments/assets/99f9778b-7ce9-44ba-a5ad-9f32c75e7bf4" />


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

<img width="1289" height="736" alt="4_4 5" src="https://github.com/user-attachments/assets/04554036-8ff0-4cbd-b10a-1d9f872d3813" />


**Link Hosting:** https://bai04-bt04-0770.onrender.com/

## 5. Kết luận

Hoàn thành ứng dụng tính điểm học tập bằng Express và Pug, sử dụng POST để tiếp nhận dữ liệu, kiểm tra đầu vào, tính điểm trung bình, xếp loại và xử lý lỗi. Đồng thời thực hiện quản lý mã nguồn trên GitHub và triển khai ứng dụng trên hosting.
