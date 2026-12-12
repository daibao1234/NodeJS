# Bài 05. Xây dựng website quản lý thư viện

## 1. Giới thiệu

Xây dựng website quản lý thư viện sử dụng Node.js và Express Framework theo mô hình MVC. Website hỗ trợ xem danh sách, xem chi tiết, thêm, chỉnh sửa, xóa và tìm kiếm sách.

**Công nghệ sử dụng:**
- Node.js, Express Framework
- Pug Template Engine
- Morgan Middleware
- HTML, CSS
- JSON lưu trữ dữ liệu

## 2. Cấu trúc thư mục

```text
Bt05/
├── controllers/
├── data/
├── images/
├── middleware/
├── models/
├── public/
├── routes/
├── views/
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 3. Các bước thực hiện

**Bước 1: Khởi tạo dự án**

```bash
npm init -y
```

**Bước 2: Cài đặt thư viện**

```bash
npm install express pug morgan
```

**Bước 3: Xây dựng chức năng**

- Model: Quản lý dữ liệu sách.
- View: Thiết kế giao diện bằng Pug và CSS.
- Controller: Xử lý các chức năng quản lý sách.
- Routes: Định tuyến các chức năng.
- Middleware: Ghi nhật ký và xử lý lỗi.

**Bước 4: Khởi chạy ứng dụng**

```bash
npm start
```

Truy cập: `http://localhost:3000`

## 4. Kết quả thực hiện trên localhost

### 4.1. Giao diện danh sách sách



<img width="1534" height="809" alt="trangchu" src="https://github.com/user-attachments/assets/4fb916a9-8ec0-4f8c-b59b-34a3d7189726" />


### 4.2. Tìm kiếm và xem chi tiết sách



<img width="1264" height="294" alt="timkiem" src="https://github.com/user-attachments/assets/93654d65-2c8b-4f33-9d34-9b10100c31df" />




<img width="1340" height="663" alt="chitietsach" src="https://github.com/user-attachments/assets/798eb79d-db59-4e8f-be3b-77c1754c127d" />


### 4.3. Thêm và chỉnh sửa sách


<img width="1311" height="771" alt="themsach" src="https://github.com/user-attachments/assets/33009c25-7001-40fd-9ba8-a6ab3f2dc374" />



### 4.4. Kiểm tra dữ liệu và ghi nhật ký


<img width="761" height="590" alt="kohople" src="https://github.com/user-attachments/assets/7fe3995d-8d65-401b-b1d9-eb7751d63a80" />



<img width="766" height="278" alt="morgan" src="https://github.com/user-attachments/assets/aff19ec3-1b8e-4526-8ada-902216e48928" />





##. Triển khai hosting miễn phí

- Đẩy mã nguồn lên GitHub trong thư mục `Bai04/Bt05`.
- Tạo dịch vụ Web Service trên nền tảng hosting hỗ trợ Node.js.
- Lệnh cài đặt: `npm install`.
- Lệnh khởi chạy: `npm start`.
- Triển khai và kiểm tra website sau khi hoàn tất.


**Link website:** https://bai04-bt05-efbk.onrender.com/books



<img width="914" height="476" alt="hosting" src="https://github.com/user-attachments/assets/46bf09d4-94b8-419e-a39d-dd173379267c" />


## 7. Kết luận

Hoàn thành website quản lý thư viện với các chức năng quản lý sách cơ bản, tìm kiếm, kiểm tra dữ liệu và xử lý lỗi. Qua bài thực hành, củng cố kiến thức về Node.js, Express, mô hình MVC và Template Engine Pug.
