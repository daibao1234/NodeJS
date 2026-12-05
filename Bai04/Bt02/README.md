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

![](images/4.2%20caidat%20express.png)

Chạy server thành công

<img width="624" height="44" alt="4 2 server chay thanh cong" src="https://github.com/user-attachments/assets/8c447b35-458f-459e-8b3f-b4f6bdc240c4" />



Hiển thị danh sách sản phẩm

<img width="1511" height="808" alt="4 2 danh sach san pham" src="https://github.com/user-attachments/assets/84acffc9-e0f3-49ee-aba1-23fec003248b" />


Xem chi tiết sản phẩm

<img width="1530" height="680" alt="4 2 xem chi tiet san pham" src="https://github.com/user-attachments/assets/ac77e3ca-4e81-492a-9478-289af45eb1e1" />


Tìm kiếm sản phẩm theo tên

<img width="1580" height="801" alt="4 2 tim kiem theo hang" src="https://github.com/user-attachments/assets/7531ebee-a3fc-4ce0-8d6e-eec278d9999d" />


Lọc sản phẩm theo giá

<img width="1589" height="712" alt="4 2 lọc san pham theo gia" src="https://github.com/user-attachments/assets/39cd45d6-2c08-404e-8e3b-a870fe2b9784" />


Thông báo khi không tìm thấy sản phẩm

<img width="1598" height="807" alt="4 2 ko tim thay san pham" src="https://github.com/user-attachments/assets/9337b742-74d9-4a63-b572-fa09d9faad09" />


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


**Link website Render:https://bai4-bt02.onrender.com/

### 4. Hình ảnh minh chứng

Trạng thái Deploy thành công

<img width="1584" height="793" alt="4 2 dua len hosting mien phi" src="https://github.com/user-attachments/assets/2c1df4bb-7498-4159-9802-f626fb32e0a1" />


Giao diện website chạy trên Render

<img width="1592" height="763" alt="4 2 giao dien chay tren render" src="https://github.com/user-attachments/assets/0edc6651-f257-47c7-a033-0e1f6b987ad2" />

