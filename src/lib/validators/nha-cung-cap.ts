import { z } from "zod";

export const nhaCungCapChiSchema = z.object({
  ma_ncc: z.string({ error: "Vui lòng nhập mã NCC" }).min(1, "Vui lòng nhập mã NCC"),
  ten_ncc: z.string({ error: "Vui lòng nhập tên NCC" }).min(1, "Vui lòng nhập tên NCC"),
  dia_chi: z.string().optional(),
  so_dien_thoai: z.string().optional(),
  email: z.string().email("Email không hợp lệ").optional().or(z.literal("")),
  nguoi_lien_he: z.string().optional(),
  ghi_chu: z.string().optional(),
  trang_thai: z.enum(["active", "inactive"]).optional(),
});

export const loaiChiSchema = z.object({
  ma_loai_chi: z.string({ error: "Vui lòng nhập mã loại chỉ" }).min(1, "Vui lòng nhập mã loại chỉ"),
  ten_loai_chi: z.string({ error: "Vui lòng nhập tên loại chỉ" }).min(1, "Vui lòng nhập tên loại chỉ"),
  ma_tex: z.string().optional(),
  mo_ta: z.string().optional(),
  is_active: z.boolean().optional(),
});

export const mauChiSchema = z.object({
  loai_chi_id: z.number({ error: "Vui lòng chọn loại chỉ" }),
  ma_mau_chi: z.string({ error: "Vui lòng nhập mã màu" }).min(1, "Vui lòng nhập mã màu"),
  ten_mau_chi: z.string({ error: "Vui lòng nhập tên màu" }).min(1, "Vui lòng nhập tên màu"),
  hex_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Mã màu không hợp lệ").optional().or(z.literal("")),
  is_active: z.boolean().optional(),
});

export type NhaCungCapChiInput = z.infer<typeof nhaCungCapChiSchema>;
export type LoaiChiInput = z.infer<typeof loaiChiSchema>;
export type MauChiInput = z.infer<typeof mauChiSchema>;

