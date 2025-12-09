import { z } from "zod";

export const nhapKhoSchema = z.object({
  mau_chi_id: z.number({ error: "Vui lòng chọn màu chỉ" }),
  nha_cung_cap_id: z.number({ error: "Vui lòng chọn nhà cung cấp" }),
  so_luong: z.number({ error: "Vui lòng nhập số lượng" }).positive("Số lượng phải lớn hơn 0"),
  don_vi: z.string().min(1, "Vui lòng nhập đơn vị"),
  tham_chieu_don: z.string().optional(),
  ghi_chu: z.string().optional(),
});

export const xuatKhoSchema = z.object({
  kho_chi_id: z.number({ error: "Vui lòng chọn kho" }),
  so_luong: z.number({ error: "Vui lòng nhập số lượng" }).positive("Số lượng phải lớn hơn 0"),
  bo_phan_nhan: z.string({ error: "Vui lòng chọn bộ phận nhận" }).min(1, "Vui lòng chọn bộ phận nhận"),
  nguoi_nhan_id: z.string({ error: "Vui lòng chọn người nhận" }).min(1, "Vui lòng chọn người nhận"),
  ghi_chu: z.string().optional(),
});

export type NhapKhoInput = z.infer<typeof nhapKhoSchema>;
export type XuatKhoInput = z.infer<typeof xuatKhoSchema>;

