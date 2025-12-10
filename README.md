# Quản lý Đặt Chỉ & Thùng - Nhà máy May

Ứng dụng web quản lý đặt chỉ, đặt thùng, kho và định mức cho nhà máy may.

## Cài đặt & Chạy

```bash
npm install
npm run dev
```

Truy cập: http://localhost:3000

## Cấu hình môi trường

Tạo file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=<supabase_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon_key>
JWT_SECRET=<jwt_secret>
```

## Các module chính

- **Đặt chỉ** - Tạo và theo dõi đơn đặt chỉ may
- **Đặt thùng** - Tạo và theo dõi đơn đặt thùng carton
- **Kho chỉ** - Nhập/xuất kho, xem tồn kho và lịch sử
- **Định mức** - Thiết lập định mức chỉ theo mã hàng
- **Đơn hàng PO** - Quản lý PO từ khách hàng
- **Nhà cung cấp** - Quản lý NCC, loại chỉ, màu chỉ

## Tech Stack

- Next.js 15 (App Router)
- Supabase (PostgreSQL)
- Tailwind CSS + shadcn/ui
- TypeScript
