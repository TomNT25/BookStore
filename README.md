# Hệ thống Quản lý Nhà Sách (BookStore Management System)

Đây là dự án quản lý nhà sách sử dụng kiến trúc Microservices cơ bản với MongoDB, ASP.NET Core Web API, React + Tailwind CSS, và Docker.

---

## 🚀 Cách 1: Chạy toàn bộ hệ thống bằng Docker Compose (Khuyên dùng)

Cách dễ nhất để chạy toàn bộ hệ thống (bao gồm Backend và Frontend) là sử dụng Docker Compose. Bạn chỉ cần cài đặt [Docker Desktop](https://www.docker.com/products/docker-desktop/).

1. Mở Terminal/PowerShell tại thư mục gốc của dự án (`FinalProject`).
2. Chạy lệnh sau:
   ```bash
   docker-compose up -d --build
   ```
3. Đợi vài phút để Docker tải và build các images. Sau đó, truy cập:
   - **Frontend (Giao diện Quản trị):** [http://localhost:3000](http://localhost:3000)
   - **Backend API:** [http://localhost:5000/api/dashboard/stats](http://localhost:5000/api/dashboard/stats)

Để dừng hệ thống, chạy lệnh:
```bash
docker-compose down
```

---

## 💻 Cách 2: Chạy trực tiếp (Local Development)

Nếu bạn muốn chạy từng phần riêng biệt để phát triển hoặc không dùng Docker.

### 1. Database (MongoDB)
Dữ liệu mẫu nằm trong thư mục `BookStore-Database/seed`. 
- **Lưu ý:** Backend hiện tại đang kết nối trực tiếp đến **MongoDB Atlas (Cloud)** theo chuỗi kết nối trong `appsettings.json`, nên bạn **không cần cài đặt hay chạy MongoDB cục bộ** để bắt đầu.
- Nếu bạn muốn import thêm dữ liệu vào cloud và bị lỗi `mongoimport is not recognized`, bạn cần tải và cài đặt [MongoDB Command Line Database Tools](https://www.mongodb.com/try/download/database-tools), sau đó thêm vào biến môi trường PATH của Windows.
- Hoặc cách đơn giản hơn: Dùng phần mềm **MongoDB Compass**, kết nối tới cluster bằng chuỗi connection string, chọn tính năng **Add Data -> Import JSON file** cho từng collection.

### 2. Chạy Backend (ASP.NET Core)
1. Mở Terminal mới, di chuyển vào thư mục Backend:
   ```bash
   cd BookStore-Backend
   ```
2. Chạy dự án:
   ```bash
   dotnet run
   ```
3. API sẽ chạy ở địa chỉ `http://localhost:5000` hoặc một cổng khác (bạn có thể kiểm tra trong log của terminal, ví dụ `http://localhost:5xxx`).

### 3. Chạy Frontend (React/Vite)
*Lưu ý: Đối với Vite, lệnh chạy mặc định không phải là `start` mà là `dev`.*

1. Mở Terminal mới, di chuyển vào thư mục Frontend:
   ```bash
   cd BookStore-Frontend
   ```
2. Cài đặt các thư viện (nếu chưa cài):
   ```bash
   npm install
   ```
3. Chạy dự án:
   ```bash
   npm run dev
   ```
4. Mở trình duyệt và truy cập vào link được hiển thị trong terminal (thường là `http://localhost:5173`).

---

## 🛠️ Cấu trúc thư mục
- `BookStore-Database`: Chứa dữ liệu seed JSON để import vào MongoDB.
- `BookStore-Backend`: Web API C# ASP.NET Core.
- `BookStore-Frontend`: Giao diện quản lý React + Tailwind.
- `docker-compose.yml`: Cấu hình Docker để chạy đồng thời Backend và Frontend.
- `Require.md`: Yêu cầu và tiến độ dự án.
