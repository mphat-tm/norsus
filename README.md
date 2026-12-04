# BlockVault - Kho tài nguyên Minecraft
Next.js 14 + Supabase + Tailwind + lucide-react. Deploy bằng Vercel.

## Cài đặt
1. Tạo project tại supabase.com, vào SQL Editor chạy toàn bộ file `supabase.sql`.
2. Copy `.env.example` thành `.env.local`, điền giá trị (URL và service_role key lấy ở Project Settings > API).
3. `npm install` rồi `npm run dev`. Trang quản trị: `/admin`.

## Deploy
```
git init && git add . && git commit -m "init"
git remote add origin <repo-url> && git push -u origin main
```
Vào vercel.com, Import repo, thêm 4 biến môi trường trong `.env.example`, bấm Deploy.

## Ghi chú
- File tải về dùng link ngoài (Drive, Mediafire, GitHub Releases...) vì Vercel giới hạn dung lượng upload. Chỉ ảnh bìa được upload lên Supabase Storage.
- Đổi `ADMIN_PASSWORD` và `ADMIN_SECRET` thành giá trị mạnh.
