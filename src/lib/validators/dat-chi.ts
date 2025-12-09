import { z } from "zod";

export const datChiSchema = z.object({
  nha_cung_cap_id: z.number({ error: "Vui lòng chọn nhà cung cấp" }),
  loai_chi_id: z.number({ error: "Vui lòng chọn loại chỉ" }),
  mau_chi_id: z.number({ error: "Vui lòng chọn màu chỉ" }),
  so_luong: z.number({ error: "Vui lòng nhập số lượng" }).positive("Số lượng phải lớn hơn 0"),
  don_vi: z.string().min(1, "Vui lòng nhập đơn vị"),
  ngay_can_hang: z.string().optional(),
  ghi_chu: z.string().optional(),
});

export const datChiStatusSchema = z.object({
  trang_thai: z.enum(["draft", "pending", "approved", "ordered", "received", "cancelled"]),
});

export type DatChiInput = z.infer<typeof datChiSchema>;
export type DatChiStatusInput = z.infer<typeof datChiStatusSchema>;

