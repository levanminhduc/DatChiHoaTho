export type DatThungTrangThai = "draft" | "pending" | "approved" | "ordered" | "received" | "cancelled";

export interface LoaiThung {
  id: number;
  ma_loai_thung: string;
  ten_loai_thung: string;
  kich_thuoc: string | null;
  mo_ta: string | null;
  is_active: boolean;
  created_at: string;
}

export interface DatThung {
  id: number;
  ma_don_dat_thung: string;
  employee_id: string;
  nha_cung_cap_id: number | null;
  loai_thung_id: number | null;
  kich_thuoc: string | null;
  so_luong: number;
  don_vi: string;
  ngay_dat: string;
  ngay_can_hang: string | null;
  ghi_chu: string | null;
  trang_thai: DatThungTrangThai;
  created_at: string;
  updated_at: string;
}

export interface DatThungWithRelations extends DatThung {
  nha_cung_cap_thung: { id: number; ma_ncc: string; ten_ncc: string } | null;
  loai_thung: { id: number; ma_loai_thung: string; ten_loai_thung: string } | null;
}

export interface DatThungFilters {
  trang_thai?: DatThungTrangThai;
  nha_cung_cap_id?: number;
  from_date?: string;
  to_date?: string;
  search?: string;
}

