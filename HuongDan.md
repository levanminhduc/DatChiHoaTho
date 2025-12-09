Bạn là một senior full-stack engineer chuyên về Next.js (App Router), Supabase, Tailwind CSS và shadcn/ui.

Nhiệm vụ: Tạo một **ứng dụng web nội bộ** cho nhà máy may, nơi **nhân viên đăng nhập** và thực hiện các nghiệp vụ: 
-- Đã có file env.local kết nối đến Supabase và đã tạo sẵn tất cả bảng sẵn
1. Tạo **đơn đặt chỉ**
2. Tạo **đơn đặt thùng carton**
3. Quản lý **nhập kho / xuất kho chỉ**
4. Ghi nhận **xuất kho cho bộ phận nào, cho nhân viên nào**
5. Cài đặt **định mức chỉ cho đơn hàng / mã hàng**
6. Quản lý **nhà cung cấp chỉ** (loại chỉ, màu chỉ)
7. Khách hàng đặt hàng theo **PO đơn đặt hàng, mã hàng (style)** và hệ thống lưu lại **định mức chỉ gắn với mã hàng đã may**

Yêu cầu:
- Giao diện **responsive trên mọi thiết bị (mobile, tablet, desktop)**
- Sử dụng **Supabase** làm database
- Dùng **bảng `employees` đã tồn tại trong Supabase** để xác thực đăng nhập (không dùng Supabase Auth mặc định, mà dùng bảng `employees` custom)

Hãy tạo **full codebase** với các yêu cầu chi tiết sau.

----------------------------------------------------------------------
I. TECH STACK & CẤU TRÚC DỰ ÁN

- **Next.js** (App Router, TypeScript)
- **Supabase**: PostgreSQL + `@supabase/supabase-js`
- **Tailwind CSS**
- **shadcn/ui**: sử dụng và tái dùng component có sẵn (Card, Button, Input, Table, Sheet, Dialog,…)
- **React Hook Form + Zod** cho form & validation
- Module hóa rõ ràng: `components`, `lib`, `hooks`, `types`

Cấu trúc thư mục gợi ý:

- `src/app/(auth)/login/page.tsx`            — màn hình đăng nhập
- `src/app/(main)/layout.tsx`                — layout chính (navbar + sidebar)
- `src/app/(main)/dashboard/page.tsx`        — dashboard
- `src/app/(main)/dat-chi/page.tsx`          — quản lý đơn đặt chỉ
- `src/app/(main)/dat-thung/page.tsx`        — quản lý đơn đặt thùng
- `src/app/(main)/kho-chi/page.tsx`          — quản lý kho chỉ (tồn, nhập, xuất)
- `src/app/(main)/dinh-muc-chi/page.tsx`     — cài đặt định mức chỉ theo đơn hàng/mã hàng
- `src/app/(main)/nha-cung-cap-chi/page.tsx` — nhà cung cấp, loại chỉ, màu chỉ
- `src/app/(main)/don-hang-po/page.tsx`      — danh sách PO khách hàng, mã hàng, link định mức

- `src/components/layout/*`                  — layout, navbar, sidebar, footer
- `src/components/forms/*`                   — các form: login, dat-chi, dat-thung, kho, định mức, NCC…
- `src/components/tables/*`                  — table reuse (dat-chi, dat-thung, kho, nhà cung cấp…)
- `src/components/ui/*`                      — shadcn/ui đã import

- `src/lib/supabase/client.ts`               — Supabase client (client-side)
- `src/lib/supabase/server.ts`               — Supabase client (server-side, dùng service_role nếu cần)
- `src/lib/auth.ts`                          — xử lý đăng nhập, đọc cookie session
- `src/lib/session.ts`                       — tạo/verify token session (JWT hoặc signed cookie)
- `src/lib/validators/*`                     — Zod schema cho từng entity (dat-chi, dat-thung, kho, định mức…)
- `src/hooks/*`                              — hook như `useCurrentUser`, `useEmployees`, `useDatChiList`,…
- `src/types/*`                              — type `Employee`, `OrderThread`, `OrderCarton`, `KhoChi`, `DinhMucChi`, `Supplier`, `PO`…

----------------------------------------------------------------------
II. SUPABASE & AUTH – DÙNG BẢNG `employees` ĐỂ LOGIN

Giả định đã có bảng `employees` trong Supabase với các field tối thiểu:

- `id` (primary key)
- `employee_id` (mã nhân viên, unique, dùng để login)
- `full_name`
- `department`
- `chuc_vu`
- `password_hash` (bcrypt)
- `is_active` (boolean)

Yêu cầu:

1. Tạo Supabase client:
   - `lib/supabase/client.ts` dùng `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `lib/supabase/server.ts` dùng `SUPABASE_SERVICE_ROLE_KEY` (server-side cho các truy vấn cần quyền cao hơn nếu có)

2. Đăng nhập:
   - Form login nhập: `employee_id` + `password`
   - API route / server action:
     - Query Supabase: tìm employees theo `employee_id`
     - Nếu không tồn tại hoặc `is_active = false` → trả lỗi
     - Dùng bcrypt so sánh `password` với `password_hash`
     - Nếu đúng → tạo session token (JWT hoặc signed token) lưu trong **HTTP-only cookie**
       - Payload nên chứa: `employee_id`, `full_name`, `department`, `chuc_vu`
     - Nếu sai → trả lỗi "Sai tài khoản hoặc mật khẩu"

3. Bảo vệ route:
   - Tạo middleware / server helper kiểm tra cookie session cho group route `(main)`
   - Nếu không có session hợp lệ → redirect về `/login`
   - Nếu có → cho phép vào dashboard & các trang nghiệp vụ

4. Hook tiện ích:
   - `useCurrentUser()` — đọc session (qua API `/api/me` hoặc server component) để lấy thông tin nhân viên hiện tại

Form login dùng:
- shadcn/ui: `Card`, `Input`, `Label`, `Button`, `Form`, `FormField`, `FormMessage`
- React Hook Form + Zod cho validation (required, min length,…)

Layout login **responsive** (mobile-first, card ở giữa màn hình, desktop có thể chia 2 cột: banner + form).

----------------------------------------------------------------------
III. MÔ HÌNH DỮ LIỆU & NGHIỆP VỤ CHÍNH

Vì đây là prompt cho code generator, hãy tạo **type + schema** (Prisma hoặc TypeScript types + Supabase SQL) cho các phần sau. Đã tạo các bảng dưới đây.

1. ĐƠN ĐẶT CHỈ (`dat_chi`)
   - Mục đích: nhân viên tạo đơn đặt chỉ may theo nhu cầu sản xuất.
   - Field gợi ý:
     - `id`
     - `ma_don_dat_chi` (auto-generate, unique, dạng: DC-YYYYMMDD-xxxx)
     - `employee_id` (người lập đơn, liên kết bảng `employees`)
     - `nha_cung_cap_id` (FK đến nhà cung cấp chỉ)
     - `loai_chi_id` (FK)
     - `mau_chi_id` (FK)
     - `so_luong` (numeric)
     - `don_vi` (cone/kg/m)
     - `ngay_dat`
     - `ngay_can_hang`
     - `ghi_chu`
     - `trang_thai` (draft/pending/approved/ordered/received)

   - Chức năng:
     - CRUD (tối thiểu: create, list, view detail, update status)
     - Filtering: theo **trạng thái, ngày đặt, nhà cung cấp, mã đơn**
     - Pagination, sorting
   - UI:
     - Dùng table của shadcn/ui + search + filter + pagination
     - Responsive: mobile hiển thị dạng list/card, desktop dạng bảng đầy đủ

2. ĐƠN ĐẶT THÙNG CARTON (`dat_thung`)
   - Tương tự `dat_chi` nhưng có field riêng:
     - `loai_thung`
     - `kich_thuoc`
     - `so_luong`
     - `don_vi` (thùng)
   - UI & logic tương tự 1.

3. KHO CHỈ (`kho_chi`) – NHẬP / XUẤT KHO
   - Bảng `kho_chi`:
     - `id`
     - `mau_chi_id` (mã màu + loại chỉ)
     - `nha_cung_cap_id`
     - `so_luong_ton`
     - `don_vi` (cone/kg/m)
     - `ngay_cap_nhat_gan_nhat`

   - Bảng `lich_su_xuat_nhap_kho`:
     - `id`
     - `kho_chi_id`
     - `loai_giao_dich` (nhap/xuat)
     - `so_luong`
     - `don_vi`
     - `bo_phan_nhan` (tên bộ phận: cắt, may, hoàn thiện,…)
     - `nguoi_nhan_id` (FK employees – xuất cho ai)
     - `nguoi_thuc_hien_id` (FK employees – ai lập phiếu)
     - `ngay_giao_dich`
     - `tham_chieu_don` (optional, liên kết đơn đặt hàng/PO hoặc mã lô)

   - Chức năng UI:
     - Trang `kho-chi`:
       - Bảng tồn kho hiện tại (group theo màu, loại, NCC)
       - Action:
         - **Nhập kho**: mở form (Dialog/Sheet) nhập số lượng, chọn `mau_chi`, NCC, ngày, tham chiếu đơn đặt
         - **Xuất kho**: form bắt buộc chọn:
           - Bộ phận nhận
           - Người nhận (select từ bảng employees)
           - Số lượng xuất
     - Lịch sử nhập/xuất:
       - Bảng có filter theo: ngày, loại giao dịch, bộ phận, người nhận.

4. ĐỊNH MỨC CHỈ (`dinh_muc_chi`)
   - Gắn với **mã hàng (style)** và **PO đơn hàng** từ khách hàng.
   - Bảng gợi ý:
     - `dinh_muc_chi`:
       - `id`
       - `ma_hang` (style)
       - `po_so` (số PO đơn hàng)
       - `nha_khach_hang` / `customer_name` (optional)
       - `loai_chi_id`
       - `mau_chi_id`
       - `dinh_muc_tren_1_san_pham` (numeric, đơn vị: m/cone/kg tuỳ config)
       - `ghi_chu`
       - `created_by` (employees)
       - `created_at`, `updated_at`

   - Khi khách hàng đặt hàng theo PO + mã hàng:
     - Có trang `don-hang-po`:
       - Lưu thông tin PO:
         - `id`, `po_so`, `ma_hang`, `so_luong`, `khach_hang`, `ngay_dat`, `ngay_giao_du_kien`
       - Link tới định mức chỉ:
         - Hiển thị định mức chỉ hiện tại theo `ma_hang`
         - Cho phép xem/sửa định mức (nếu có quyền)

   - UI:
     - Trang `dinh-muc-chi`:
       - Form tạo/sửa định mức cho `ma_hang`
       - Bảng list theo: `ma_hang`, `po_so`, `loai_chi`, `mau_chi`, `định mức`

5. NHÀ CUNG CẤP CHỈ & DANH MỤC LOẠI CHỈ / MÀU CHỈ

   - Bảng `nha_cung_cap_chi`:
     - `id`
     - `ma_ncc`
     - `ten_ncc`
     - `dia_chi`
     - `so_dien_thoai`
     - `email`
     - `nguoi_lien_he`
     - `trang_thai` (active/inactive)

   - Bảng `loai_chi`:
     - `id`
     - `ma_tex`
     - `mo_ta`

   - Bảng `mau_chi`:
     - `id`
     - `loai_chi_id`
     - `ma_mau_chi`
     - `ten_mau_chi`

   - Có thể có bảng liên kết giá:
     - `mau_chi_nha_cung_cap`:
       - `id`
       - `mau_chi_id`
       - `nha_cung_cap_id`
       - `ma_san_pham_ncc`
       - `gia_moi_don_vi`
       - `don_vi` (cone/kg/m)
       - `lead_time_ngay`
       - `ngay_cap_nhat_gia`

   - UI:
     - Trang `nha-cung-cap-chi`: CRUD NCC, list, filter hoạt động/không.
     - Trang `loai-chi` & `mau-chi`: danh sách, tạo mới, sửa, xóa.
     - Form đặt chỉ sẽ **select** từ các list này.

----------------------------------------------------------------------
IV. GIAO DIỆN RESPONSIVE & TÁI SỬ DỤNG COMPONENT SHADCN

Yêu cầu chung UI:

- **Mobile-first**:
  - Top navbar nhỏ gọn (logo + menu button + avatar user)
  - Sidebar chuyển thành `Sheet`/`Drawer` khi màn hình nhỏ
- **Desktop**:
  - Sidebar cố định bên trái (~240px), main content `flex-1`, max width 7xl, `mx-auto`, padding hợp lý
- Dùng Tailwind + shadcn/ui, tránh width cố định, dùng `w-full`, `max-w-*`, `flex`, `grid`, `gap-*`, `overflow-x-auto` cho table.

Bắt buộc dùng/tái sử dụng các component shadcn/ui:

- Layout:
  - `Sheet` (sidebar mobile)
  - `DropdownMenu` (menu user)
  - `ScrollArea` (content dài)
- Form:
  - `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormMessage`
  - `Input`, `Select`, `Textarea`, `Button`
- Bảng:
  - `Table`, `Data Table`,  `TableHeader`, `TableRow`, `TableHead`, `TableBody`, `TableCell`
- Feedback:
  - `Sonner` ,`Badge`, `Alert Dialog`, `Toast`

Tạo các component chung:

- `components/layout/AppLayout.tsx`
- `components/layout/Sidebar.tsx`
- `components/layout/Topbar.tsx`
- `components/forms/LoginForm.tsx`
- `components/tables/DatChiTable.tsx`
- `components/tables/DatThungTable.tsx`
- `components/tables/KhoChiTable.tsx`

----------------------------------------------------------------------
V. CODE QUALITY & HƯỚNG DẪN CHẠY

- Tất cả dùng **TypeScript**, có type cho:
  - `employees`, `DatChiOrder`, `DatThungOrder`, `KhoChiRecord`, `KhoChiTransaction`, `DinhMucChiRecord`, `Supplier`, `POOrder`
- Tách logic vào:
  - `lib/auth.ts` (login/logout, get current user)
  - `lib/supabase/*`
  - `lib/validators/*`
- Form sử dụng:
  - React Hook Form + Zod, hiển thị lỗi rõ ràng.

Hãy trả về:

1. Sơ đồ / mô tả cấu trúc thư mục
2. Các file code **chính** (đặc biệt: login, layout, các page chính, supabase client, auth)

Mục tiêu: có sẵn bảng `employee` → nhân viên đăng nhập được, tạo được đơn đặt chỉ / đặt thùng, quản lý nhập – xuất kho (biết xuất cho bộ phận nào, cho ai), cài đặt định mức chỉ cho đơn hàng / mã hàng / PO, quản lý nhà cung cấp chỉ (loại chỉ, màu chỉ), và mọi UI đều **responsive trên mọi thiết bị**.
