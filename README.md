# 💪 Hướng dẫn cài đặt sau khi pull code về

Đây là hướng dẫn giúp bạn thiết lập đầy đủ môi trường khi lần đầu làm việc với dự án. Bao gồm các bước cài đặt thư viện, cấu hình pre-commit hook để kiểm tra lỗi trước khi commit.

---

## 1. Cài đặt các thư viện

```bash
npm install --f
```

Lệnh này sẽ:

* Tự động cài Husky
* Thêm pre-commit hook vào Git
* Update file .husky/pre-commit thành 
```bash
#!/bin/sh
sh scripts/pre-commit.sh
```

---

## 2. Cấp quyền thực thi cho file pre-commit

Do Git **không theo dõi quyền chmod**, bạn cần chạy tay 1 lần sau khi pull:

```bash
chmod +x scripts/pre-commit.sh
```

> ⚠️ Nếu không cấp quyền, pre-commit hook sẽ không hoạt động.

---

## 3. Kiểm tra pre-commit hook hoạt động

Thử sửa một file `.ts` rồi commit:

```bash
git commit -am "test hook"
```

Nếu file vi phạm một trong các lỗi ESLint sau, commit sẽ bị chặn:

* ❌ `no-unused-vars`
* ❌ `no-console`
* ❌ `no-empty`

✅ Khi commit thành công: các file được fix tự động nếu có thể.
❌ Nếu thất bại: lỗi sẽ được ghi vào file `debug.txt` ở thư mục gốc dự án.

---

## 4. Cách bỏ qua lỗi `any` (nếu thật sự cần)

Khi cần dùng `any` mà không muốn bị ESLint chặn, hãy dùng cú pháp sau:

```ts
// eslint-disable-next-line @typescript-eslint/no-explicit-any
onEdit(row: any): void {
  this.selectedKho = { ...row };
  this.displayDialogEdit = true;
}
```

## 5. Cách bỏ qua lỗi `never used` (nếu thật sự cần)

Khi cần dùng `never used` mà không muốn bị ESLint chặn, hãy dùng cú pháp sau:

```ts
// eslint-disable-next-line @typescript-eslint/no-unused-vars
//Code here
```

> ⚠️ Chỉ dùng khi thật sự cần thiết.

---

## ✅ Kết luận

Sau khi hoàn tất các bước trên:

* Mỗi commit sẽ được kiểm tra tự động với ESLint.
* Giúp code base sạch, đồng nhất và ít bug hơn.
* Nếu gặp lỗi không rõ, xem nội dung trong `debug.txt` hoặc liên hệ người quản lý dự án.
