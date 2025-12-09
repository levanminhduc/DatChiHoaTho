import { z } from "zod";

export const dinhMucChiSchema = z.object({
  ma_hang: z.string({ error: "Vui lòng nhập mã hàng" }).min(1, "Vui lòng nhập mã hàng"),
  po_id: z.number().optional(),
  loai_chi_id: z.number({ error: "Vui lòng chọn loại chỉ" }),
  mau_chi_id: z.number({ error: "Vui lòng chọn màu chỉ" }),
  dinh_muc_tren_1_san_pham: z.number({ error: "Vui lòng nhập định mức" }).positive("Định mức phải lớn hơn 0"),
  don_vi: z.string().min(1, "Vui lòng nhập đơn vị"),
  ghi_chu: z.string().optional(),
});

export type DinhMucChiInput = z.infer<typeof dinhMucChiSchema>;

