# BÀI 5: XÂY DỰNG ỨNG DỤNG WEB HƯỚNG MÁY CHỦ

## 1. Giới thiệu

Xây dựng ứng dụng RESTful API quản lý công việc hằng ngày (Task Management API) sử dụng Node.js, Express.js và MongoDB Atlas.

Ứng dụng cho phép người dùng thực hiện các chức năng quản lý công việc như thêm mới, xem danh sách, xem chi tiết, cập nhật, xóa và lọc công việc theo trạng thái hoặc mức độ ưu tiên.

### Công nghệ sử dụng

- **Backend:** Node.js, Express.js.
- **Database:** MongoDB Atlas, Mongoose.
- **Kiểm thử API:** Postman.
- **Định dạng dữ liệu:** JSON.
- **Hosting:** Render.
- **Quản lý mã nguồn:** GitHub.

### Các chức năng API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc mới |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành |
| GET | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao |

Ứng dụng sử dụng mô hình Models, Controllers và Routes để tổ chức mã nguồn, xử lý dữ liệu JSON và trả về các mã trạng thái HTTP phù hợp.

---

## 2. Hình ảnh chạy các bước và kết quả cuối cùng trên Localhost

Địa chỉ chạy ứng dụng:

```text
http://localhost:3000
```

Các API được kiểm thử bằng Postman.

### 2.1. Khởi động Server và kết nối MongoDB Atlas

Khởi động ứng dụng Node.js/Express và kiểm tra kết nối đến cơ sở dữ liệu MongoDB Atlas thành công.

**Hình 1: Server khởi động và kết nối MongoDB Atlas thành công**

<img width="702" height="333" alt="server_running" src="https://github.com/user-attachments/assets/8874fb9a-2388-4d71-98c3-a7ded604bd03" />


### 2.2. Thêm mới công việc

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Kết quả mong đợi:** 201 Created.

Thực hiện gửi dữ liệu JSON để tạo một công việc mới và kiểm tra kết quả trả về.

**Hình 2: Thêm mới công việc thành công**

<img width="1598" height="845" alt="post_create" src="https://github.com/user-attachments/assets/b625b53c-d16f-424f-a572-2bfbfd45e6c1" />


### 2.3. Lấy danh sách công việc

- **Method:** GET
- **Endpoint:** `/api/tasks`
- **Kết quả mong đợi:** 200 OK.

Kiểm tra danh sách công việc đã được lưu trữ trong MongoDB Atlas.

**Hình 3: Lấy danh sách công việc thành công**

<img width="1152" height="732" alt="get_all" src="https://github.com/user-attachments/assets/1a044517-7b1c-4b29-8c4c-14a4a36f283c" />


### 2.4. Xem chi tiết công việc theo ID

- **Method:** GET
- **Endpoint:** `/api/tasks/:id`
- **Kết quả mong đợi:** 200 OK.

Truy vấn thông tin chi tiết của một công việc thông qua ID.

**Hình 4: Xem chi tiết công việc thành công**

<img width="1209" height="741" alt="get_id" src="https://github.com/user-attachments/assets/c83e1cfe-5795-4208-89a3-2e0b3c9190d8" />


### 2.5. Lọc công việc đã hoàn thành

- **Method:** GET
- **Endpoint:** `/api/tasks?status=completed`
- **Kết quả mong đợi:** 200 OK.

Lọc và hiển thị danh sách các công việc có trạng thái hoàn thành.

**Hình 5: Lọc công việc theo trạng thái hoàn thành**

<img width="1174" height="713" alt="get_status" src="https://github.com/user-attachments/assets/4c519d45-4f03-445e-959e-f0691c1f8b1c" />


### 2.6. Lọc công việc có mức độ ưu tiên cao

- **Method:** GET
- **Endpoint:** `/api/tasks?priority=high`
- **Kết quả mong đợi:** 200 OK.

Lọc danh sách các công việc có mức độ ưu tiên cao.

**Hình 6: Lọc công việc theo mức độ ưu tiên**

<img width="1052" height="692" alt="fillter_priority" src="https://github.com/user-attachments/assets/4962e218-d212-45ed-8fa5-21ed305eca38" />


### 2.7. Cập nhật công việc

- **Method:** PUT
- **Endpoint:** `/api/tasks/:id`
- **Kết quả mong đợi:** 200 OK.

Thực hiện thay đổi thông tin công việc thông qua ID và kiểm tra dữ liệu sau khi cập nhật.

**Hình 7: Cập nhật công việc thành công**

<img width="1061" height="664" alt="put_update" src="https://github.com/user-attachments/assets/a8163b6f-dd9f-463f-be44-e97753826afe" />


### 2.8. Xóa công việc

- **Method:** DELETE
- **Endpoint:** `/api/tasks/:id`
- **Kết quả mong đợi:** 200 OK.

Thực hiện xóa công việc theo ID và kiểm tra kết quả trả về từ hệ thống.

**Hình 8: Xóa công việc thành công**

<img width="1044" height="657" alt="put_delete" src="https://github.com/user-attachments/assets/e8c61bb5-b4db-4be9-9452-0d92b9a40408" />



## 3. Kiểm thử các trường hợp dữ liệu không hợp lệ

Ngoài các chức năng chính, ứng dụng còn được kiểm thử với những trường hợp dữ liệu không hợp lệ nhằm đảm bảo khả năng xử lý lỗi của API.

### 3.1. Dữ liệu thêm mới không hợp lệ

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Kết quả mong đợi:** 400 Bad Request.

Kiểm tra trường hợp gửi dữ liệu thiếu hoặc không đáp ứng yêu cầu hợp lệ khi tạo công việc.

**Hình 9: Kiểm tra lỗi dữ liệu thêm mới không hợp lệ**

<img width="1033" height="509" alt="error_400body" src="https://github.com/user-attachments/assets/0a375758-7a7d-4be8-89c2-6768b252ee06" />


### 3.2. ID không đúng định dạng ObjectId

- **Method:** GET
- **Endpoint:** `/api/tasks/123`
- **Kết quả mong đợi:** 400 Bad Request.

Kiểm tra trường hợp truyền ID không đúng định dạng ObjectId của MongoDB.

**Hình 10: Kiểm tra lỗi ID không hợp lệ**

<img width="1034" height="520" alt="error_400id" src="https://github.com/user-attachments/assets/e51caca2-0703-43fb-8f9a-3a6356d73b90" />


### 3.3. Không tìm thấy công việc

- **Method:** GET
- **Endpoint:** `/api/tasks/65a1b2c3d4e5f60718293a4b`
- **Kết quả mong đợi:** 404 Not Found.

Kiểm tra trường hợp ID đúng định dạng nhưng không tồn tại trong cơ sở dữ liệu.

**Hình 11: Kiểm tra lỗi không tìm thấy công việc**

<img width="1012" height="523" alt="error_404not_found" src="https://github.com/user-attachments/assets/431062ea-4152-41ca-82d8-f1feab06df8f" />



## 4. Triển khai ứng dụng trên Free Hosting và đường link truy cập

Ứng dụng được triển khai trên nền tảng Render kết hợp với MongoDB Atlas để lưu trữ dữ liệu trực tuyến.

### 4.1. Các bước triển khai miễn phí trên Render

**Bước 1: Cấu hình MongoDB Atlas**

- Truy cập MongoDB Atlas.
- Mở mục Network Access.
- Thêm địa chỉ IP `0.0.0.0/0` để cho phép kết nối từ Render.
- Kiểm tra Database User và chuỗi kết nối MongoDB.

**Bước 2: Đưa mã nguồn lên GitHub**

Đẩy mã nguồn bài thực hành lên GitHub theo cấu trúc repository:

```text
NodeJS/
└── Bai05/
    └── QuanlyCV/
        ├── controllers/
        ├── models/
        ├── routes/
        ├── app.js
        ├── package.json
        ├── package-lock.json
        └── README.md


**Bước 3: Tạo Web Service trên Render**

- Truy cập https://render.com/
- Đăng nhập và kết nối tài khoản GitHub.
- Chọn New → Web Service.
- Chọn repository chứa mã nguồn bài 5.

Cấu hình triển khai:

| Nội dung | Giá trị |
|---|---|
| Root Directory | `Bai05/QuanlyCV` |
| Build Command | `npm install` |
| Start Command | `npm start` |

**Bước 4: Cấu hình Environment Variables**

Thêm biến môi trường trong phần Environment của Render:

| Key | Value |
|---|---|
| `MONGODB_URI` | Chuỗi kết nối MongoDB Atlas |

**Bước 5: Deploy ứng dụng**

- Nhấn Deploy Web Service.
- Chờ Render cài đặt thư viện và khởi động ứng dụng.
- Kiểm tra trạng thái triển khai trong mục Logs.
- Sau khi triển khai thành công, truy cập URL do Render cung cấp để kiểm tra API.

### 4.2. Đường link ứng dụng đã triển khai thành công

- **URL ứng dụng:**

  https://bai05-quanlycv-4mkx.onrender.com/

- **Endpoint API:**

  https://bai05-quanlycv-4mkx.onrender.com/api/tasks

### 4.3. kết quả triển khai trên Hosting

Giao diện Render sau khi triển khai thành công

<img width="1591" height="850" alt="hosting" src="https://github.com/user-attachments/assets/776b2912-d013-4d24-9467-f891d71416b5" />


## 5. Kết luận

đã xây dựng được ứng dụng RESTful API quản lý công việc hằng ngày sử dụng Node.js, Express.js và MongoDB Atlas.

Ứng dụng đã thực hiện được các chức năng cơ bản như thêm mới, lấy danh sách, xem chi tiết, cập nhật, xóa và lọc công việc theo trạng thái hoặc mức độ ưu tiên.

ứng dụng đã được tổ chức mã nguồn theo mô hình Models, Controllers và Routes, sử dụng định dạng JSON để trao đổi dữ liệu và xử lý các trường hợp lỗi bằng mã trạng thái HTTP phù hợp.

Cuối cùng, ứng dụng được kiểm thử bằng Postman trên môi trường Localhost và triển khai trên nền tảng Render kết hợp MongoDB Atlas.
