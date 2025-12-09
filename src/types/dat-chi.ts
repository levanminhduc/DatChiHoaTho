export type DatChiTrangThai = "draft" | "pending" | "approved" | "ordered" | "received" | "cancelled";

export interface DatChi {
  id: number;
  ma_don_dat_chi: string;
  employee_id: string;
  nha_cung_cap_id: number | null;
  loai_chi_id: number | null;
  mau_chi_id: number | null;
  so_luong: number;
  don_vi: string;
  ngay_dat: string;
  ngay_can_hang: string | null;
  ghi_chu: string | null;
  trang_thai: DatChiTrangThai;
  created_at: string;
  updated_at: string;
}

export interface DatChiWithRelations extends DatChi {
  nha_cung_cap_chi: { id: number; ma_ncc: string; ten_ncc: string } | null;
  loai_chi: { id: number; ma_loai_chi: string; ten_loai_chi: string } | null;
  mau_chi: { id: number; ma_mau_chi: string; ten_mau_chi: string; hex_color: string | null } | null;
}

export interface DatChiFilters {
  trang_thai?: DatChiTrangThai;
  nha_cung_cap_id?: number;
  from_date?: string;
  to_date?: string;
  search?: string;
}

