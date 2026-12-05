# Bài 03 – Xây dựng hệ thống giám sát truy cập

## 1. Giới thiệu

Xây dựng ứng dụng Web bằng Node.js và Express Framework, sử dụng Middleware để giám sát hoạt động truy cập, thống kê số lượng yêu cầu gửi đến máy chủ và kiểm soát quyền truy cập trang quản trị.

## 2. Các chức năng đã thực hiện

- Xây dựng các trang `/`, `/news`, `/admin`, `/stats`.
- Tạo Middleware ghi nhận thời gian, phương thức HTTP và đường dẫn truy cập.
- Tạo Middleware đếm số lượng yêu cầu gửi đến máy chủ.
- Kiểm soát truy cập trang quản trị bằng mã truy cập giả lập.
- Xử lý các trạng thái HTTP 200, 403 và 404.
- Quan sát Server Logs trên Hosting miễn phí khi người dùng truy cập ứng dụng.

## 3. Cách chạy chương trình trên Localhost

**Bước 1:** Mở Terminal tại thư mục chứa mã nguồn.

**Bước 2:** Cài đặt các thư viện:

```bash
npm install
```

**Bước 3:** Khởi chạy chương trình:

```bash
node app.js
```

**Bước 4:** Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

**Bước 5:** Kiểm tra lần lượt các trang:

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang chủ |
| `/news` | Trang tin tức |
| `/admin` | Trang quản trị |
| `/stats` | Thống kê truy cập |

## 4. Hình ảnh minh chứng

### 4.1. Kiểm tra chức năng kiểm soát truy cập

**Truy cập trang quản trị khi chưa đăng nhập**

![Khi chưa đăng nhập](./images/4.3%20khi%20chua%20dang%20nhap.png)

**Đăng nhập thành công**

![Đăng nhập thành công](./images/4.3%20dang%20nhap%20thanh%20cong.png)

**Đăng nhập không chính xác**

![Đăng nhập không chính xác](./images/4.3%20dang%20nhap%20ko%20chinh%20xac.png)

### 4.2. Kiểm tra các trạng thái HTTP

**Kiểm tra lỗi 404 khi truy cập đường dẫn không tồn tại**

![Lỗi 404](./images/4.3%20loi%20404.png)

**Lệnh chạy chương trình**

![Lệnh chạy](./images/4.3%20lenh%20chay.png)

### 4.3. Kiểm tra Middleware và thống kê truy cập

**Server Logs trên Localhost**

![Server Log Localhost](./images/4.3%20server%20log%20localhost.png)

**Thống kê số lượng truy cập**

![Thống kê truy cập](./images/4.3%20thong%20ke%20truy%20cap.png)

### 4.4. Kiểm tra giao diện ứng dụng

**Trang chủ**

![Trang chủ](./images/4.3%20trang%20chu%20.png)

**Trang tin tức**

![Trang tin tức](./images/4.3%20trang%20tin%20tuc.png)

### 4.5. Triển khai ứng dụng lên Hosting miễn phí

**Trang chủ sau khi triển khai Hosting**

![Trang chủ Hosting](./images/4.3%20trang%20chu%20hosting.png)

**Server Logs trên Hosting miễn phí**

![Server Log Hosting](./images/4.3%20server%20log%20hosting%20free.png)

## 5. Triển khai ứng dụng lên Free Hosting

- Đưa mã nguồn lên dịch vụ Hosting miễn phí.
- Cấu hình môi trường chạy ứng dụng Node.js.
- Kiểm tra hoạt động của các trang sau khi triển khai.
- Theo dõi Server Logs để kiểm tra các yêu cầu truy cập từ người dùng.

**Link ứng dụng đã triển khai: https://bai04-bt03.onrender.com/

[Điền đường dẫn Hosting của bạn tại đây]

## 6. Kết quả thực hiện

Ứng dụng đã xây dựng được các trang Web theo yêu cầu, sử dụng Middleware để ghi nhận thông tin truy cập và thống kê số lượng yêu cầu gửi đến máy chủ.

Các chức năng kiểm soát quyền truy cập, xử lý trạng thái HTTP và theo dõi Server Logs đã được kiểm tra trên Localhost và Hosting miễn phí.
