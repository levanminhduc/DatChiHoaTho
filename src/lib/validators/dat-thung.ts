import { z } from "zod";

export const datThungSchema = z.object({
  nha_cung_cap_id: z.number({ error: "Vui lòng chọn nhà cung cấp" }),
  loai_thung_id: z.number({ error: "Vui lòng chọn loại thùng" }),
  kich_thuoc: z.string().optional(),
  so_luong: z.number({ error: "Vui lòng nhập số lượng" }).int().positive("Số lượng phải lớn hơn 0"),
  don_vi: z.string().min(1, "Vui lòng nhập đơn vị"),
  ngay_can_hang: z.string().optional(),
  ghi_chu: z.string().optional(),
});

export const datThungStatusSchema = z.object({
  trang_thai: z.enum(["draft", "pending", "approved", "ordered", "received", "cancelled"]),
});

export type DatThungInput = z.infer<typeof datThungSchema>;
export type DatThungStatusInput = z.infer<typeof datThungStatusSchema>;

