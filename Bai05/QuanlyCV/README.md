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

<!-- Chèn ảnh: images/server_running.png -->

![Server Running](images/server_running.png)

### 2.2. Thêm mới công việc

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Kết quả mong đợi:** 201 Created.

Thực hiện gửi dữ liệu JSON để tạo một công việc mới và kiểm tra kết quả trả về.

**Hình 2: Thêm mới công việc thành công**

<!-- Chèn ảnh: images/post_create.png -->

![Post Create](images/post_create.png)

### 2.3. Lấy danh sách công việc

- **Method:** GET
- **Endpoint:** `/api/tasks`
- **Kết quả mong đợi:** 200 OK.

Kiểm tra danh sách công việc đã được lưu trữ trong MongoDB Atlas.

**Hình 3: Lấy danh sách công việc thành công**

<!-- Chèn ảnh: images/get_all.png -->

![Get All](images/get_all.png)

### 2.4. Xem chi tiết công việc theo ID

- **Method:** GET
- **Endpoint:** `/api/tasks/:id`
- **Kết quả mong đợi:** 200 OK.

Truy vấn thông tin chi tiết của một công việc thông qua ID.

**Hình 4: Xem chi tiết công việc thành công**

<!-- Chèn ảnh: images/get_id.png -->

![Get ID](images/get_id.png)

### 2.5. Lọc công việc đã hoàn thành

- **Method:** GET
- **Endpoint:** `/api/tasks?status=completed`
- **Kết quả mong đợi:** 200 OK.

Lọc và hiển thị danh sách các công việc có trạng thái hoàn thành.

**Hình 5: Lọc công việc theo trạng thái hoàn thành**

<!-- Chèn ảnh: images/get_status.png -->

![Get Status](images/get_status.png)

### 2.6. Lọc công việc có mức độ ưu tiên cao

- **Method:** GET
- **Endpoint:** `/api/tasks?priority=high`
- **Kết quả mong đợi:** 200 OK.

Lọc danh sách các công việc có mức độ ưu tiên cao.

**Hình 6: Lọc công việc theo mức độ ưu tiên**

<!-- Chèn ảnh: images/filter_priority.png -->

![Filter Priority](images/filter_priority.png)

### 2.7. Cập nhật công việc

- **Method:** PUT
- **Endpoint:** `/api/tasks/:id`
- **Kết quả mong đợi:** 200 OK.

Thực hiện thay đổi thông tin công việc thông qua ID và kiểm tra dữ liệu sau khi cập nhật.

**Hình 7: Cập nhật công việc thành công**

<!-- Chèn ảnh: images/put_update.png -->

![Put Update](images/put_update.png)

### 2.8. Xóa công việc

- **Method:** DELETE
- **Endpoint:** `/api/tasks/:id`
- **Kết quả mong đợi:** 200 OK.

Thực hiện xóa công việc theo ID và kiểm tra kết quả trả về từ hệ thống.

**Hình 8: Xóa công việc thành công**

<!-- Chèn ảnh: images/put_delete.png -->

![Put Delete](images/put_delete.png)

---

## 3. Kiểm thử các trường hợp dữ liệu không hợp lệ

Ngoài các chức năng chính, ứng dụng còn được kiểm thử với những trường hợp dữ liệu không hợp lệ nhằm đảm bảo khả năng xử lý lỗi của API.

### 3.1. Dữ liệu thêm mới không hợp lệ

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Kết quả mong đợi:** 400 Bad Request.

Kiểm tra trường hợp gửi dữ liệu thiếu hoặc không đáp ứng yêu cầu hợp lệ khi tạo công việc.

**Hình 9: Kiểm tra lỗi dữ liệu thêm mới không hợp lệ**

<!-- Chèn ảnh: images/error_400body.png -->

![Error 400 Body](images/error_400body.png)

### 3.2. ID không đúng định dạng ObjectId

- **Method:** GET
- **Endpoint:** `/api/tasks/123`
- **Kết quả mong đợi:** 400 Bad Request.

Kiểm tra trường hợp truyền ID không đúng định dạng ObjectId của MongoDB.

**Hình 10: Kiểm tra lỗi ID không hợp lệ**

<!-- Chèn ảnh: images/error_400id.png -->

![Error 400 ID](images/error_400id.png)

### 3.3. Không tìm thấy công việc

- **Method:** GET
- **Endpoint:** `/api/tasks/65a1b2c3d4e5f60718293a4b`
- **Kết quả mong đợi:** 404 Not Found.

Kiểm tra trường hợp ID đúng định dạng nhưng không tồn tại trong cơ sở dữ liệu.

**Hình 11: Kiểm tra lỗi không tìm thấy công việc**

<!-- Chèn ảnh: images/error_404not_found.png -->

![Error 404 Not Found](images/error_404not_found.png)

---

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
```

Không đưa các thư mục `node_modules` và file `.env` chứa thông tin kết nối cơ sở dữ liệu lên GitHub.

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

Không công khai chuỗi kết nối có chứa mật khẩu cơ sở dữ liệu.

**Bước 5: Deploy ứng dụng**

- Nhấn Deploy Web Service.
- Chờ Render cài đặt thư viện và khởi động ứng dụng.
- Kiểm tra trạng thái triển khai trong mục Logs.
- Sau khi triển khai thành công, truy cập URL do Render cung cấp để kiểm tra API.

### 4.2. Đường link ứng dụng đã triển khai thành công

- **URL ứng dụng:**

  `https://<ten-service-cua-ban>.onrender.com`

- **Endpoint API:**

  `https://<ten-service-cua-ban>.onrender.com/api/tasks`

- **GitHub Repository:**

  `Dán link repository GitHub tại đây`

### 4.3. Hình ảnh kết quả triển khai trên Hosting

**Hình 12: Giao diện Render sau khi triển khai thành công**

<!-- Chèn ảnh chụp màn hình Render Deploy thành công tại đây -->

![Render Deployment](images/hosting_deployment.png)

**Hình 13: Kiểm tra API trên Hosting thành công**

<!-- Chèn ảnh Postman kiểm tra API bằng URL Render tại đây -->

![Hosting API Result](images/hosting_api_result.png)

---

## 5. Kết luận

đã xây dựng được ứng dụng RESTful API quản lý công việc hằng ngày sử dụng Node.js, Express.js và MongoDB Atlas.

Ứng dụng đã thực hiện được các chức năng cơ bản như thêm mới, lấy danh sách, xem chi tiết, cập nhật, xóa và lọc công việc theo trạng thái hoặc mức độ ưu tiên.

ứng dụng đã được tổ chức mã nguồn theo mô hình Models, Controllers và Routes, sử dụng định dạng JSON để trao đổi dữ liệu và xử lý các trường hợp lỗi bằng mã trạng thái HTTP phù hợp.

Cuối cùng, ứng dụng được kiểm thử bằng Postman trên môi trường Localhost và triển khai trên nền tảng Render kết hợp MongoDB Atlas.
