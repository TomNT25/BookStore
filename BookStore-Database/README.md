# BookStore Database

Thư mục này chứa dữ liệu mẫu (seed data) cho ứng dụng Quản lý nhà sách, sử dụng MongoDB.

## Cấu trúc Collections

1. `books`: Danh sách các cuốn sách.
2. `authors`: Danh sách tác giả.
3. `categories`: Danh mục thể loại sách.
4. `publishers`: Danh sách nhà xuất bản.
5. `customers`: Danh sách khách hàng.
6. `orders`: Danh sách đơn hàng.

## Connection String

```
mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/
```
Database Name: `BookStoreDB`

## Hướng dẫn Import dữ liệu

Nếu bạn có cài đặt MongoDB Database Tools (trong đó có `mongoimport`), bạn có thể mở Terminal/Command Prompt trong thư mục `seed` và chạy các lệnh sau:

```bash
mongoimport --uri "mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/BookStoreDB" --collection books --type json --file books.json --jsonArray

mongoimport --uri "mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/BookStoreDB" --collection authors --type json --file authors.json --jsonArray

mongoimport --uri "mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/BookStoreDB" --collection categories --type json --file categories.json --jsonArray

mongoimport --uri "mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/BookStoreDB" --collection publishers --type json --file publishers.json --jsonArray

mongoimport --uri "mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/BookStoreDB" --collection customers --type json --file customers.json --jsonArray

mongoimport --uri "mongodb+srv://hoaibao1619_db_user:dulieusach2026@cluster0.9jqdp6t.mongodb.net/BookStoreDB" --collection orders --type json --file orders.json --jsonArray
```

Ngoài ra, bạn cũng có thể sử dụng MongoDB Compass:
1. Kết nối tới cluster thông qua connection string.
2. Tạo database `BookStoreDB`.
3. Tạo từng collection (books, authors, categories...) và sử dụng tính năng **Add Data -> Import File** để chọn file JSON tương ứng.
