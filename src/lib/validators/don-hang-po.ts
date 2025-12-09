import { z } from "zod";

export const khachHangSchema = z.object({
  ma_khach_hang: z.string({ error: "Vui lòng nhập mã khách hàng" }).min(1, "Vui lòng nhập mã khách hàng"),
  ten_khach_hang: z.string({ error: "Vui lòng nhập tên khách hàng" }).min(1, "Vui lòng nhập tên khách hàng"),
  dia_chi: z.string().optional(),
  so_dien_thoai: z.string().optional(),
  email: z.string().email("Email không hợp lệ").optional().or(z.literal("")),
  nguoi_lien_he: z.string().optional(),
  is_active: z.boolean().optional(),
});

export const donHangPoSchema = z.object({
  po_so: z.string({ error: "Vui lòng nhập số PO" }).min(1, "Vui lòng nhập số PO"),
  khach_hang_id: z.number({ error: "Vui lòng chọn khách hàng" }),
  ma_hang: z.string({ error: "Vui lòng nhập mã hàng" }).min(1, "Vui lòng nhập mã hàng"),
  ten_san_pham: z.string().optional(),
  so_luong: z.number({ error: "Vui lòng nhập số lượng" }).int().positive("Số lượng phải lớn hơn 0"),
  don_vi: z.string().min(1, "Vui lòng nhập đơn vị"),
  ngay_giao_du_kien: z.string().optional(),
  ghi_chu: z.string().optional(),
});

export const donHangPoStatusSchema = z.object({
  trang_thai: z.enum(["pending", "in_production", "completed", "shipped", "cancelled"]),
});

export type KhachHangInput = z.infer<typeof khachHangSchema>;
export type DonHangPoInput = z.infer<typeof donHangPoSchema>;
export type DonHangPoStatusInput = z.infer<typeof donHangPoStatusSchema>;

