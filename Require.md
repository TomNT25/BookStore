"Xây dựng hệ thống quản lý dữ liệu phi cấu trúc "

Requirement:
1. Tìm hiểu hệ quản trị CSDL phi cấu trúc, thiết kế dữ liệu
2. Xây dựng ứng dụng quản lý từ bộ dữ liệu trên "Quản lý nhà sách"

Sử dụng MongoDB, ASP.NET Core, React, Tailwind CSS, Docker

MongoDB Connection String:
mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/

---

## Tiến độ thực hiện (Đã cập nhật)
- [x] **BookStore-Database**: Đã tạo thư mục chứa dữ liệu seed (`books`, `authors`, `categories`, `publishers`, `customers`, `orders`) dạng JSON cho MongoDB và file `README.md` hướng dẫn import.
- [x] **BookStore-Backend**: Đã tạo Web API bằng ASP.NET Core 8.0, cấu hình kết nối MongoDB, tạo các Models (phi cấu trúc với embedded documents), Repository/Services. Đã hoàn thiện toàn bộ hệ thống API Controllers (Full CRUD cho `Books`, `Orders`, `Dashboard`, `Authors`, `Categories`, `Customers`, `Publishers`) và cấu hình CORS. Đã cấu hình Swagger. Đã tạo `Dockerfile`.
- [x] **BookStore-Frontend**: Đã khởi tạo React project bằng Vite, cài đặt Tailwind CSS, React Router, Axios, Lucide-React. Đã xây dựng Layout, Sidebar, trang Dashboard (đã thiết kế lại Premium) và các trang Quản lý Sách, Tác giả, Thể loại, Khách hàng, Đơn hàng với đầy đủ chức năng CRUD kết nối qua Axios. Đã tạo `Dockerfile`.
- [x] **Docker Compose**: Đã tạo file `docker-compose.yml` liên kết Backend (port 5000) và Frontend (port 3000) với nhau.
- [x] **Git**: Đã tạo file `.gitignore` ở thư mục gốc để lọc bỏ `node_modules`, `bin/obj`, `dist` và các file cấu hình cục bộ.