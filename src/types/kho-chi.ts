export interface KhoChi {
  id: number;
  mau_chi_id: number | null;
  nha_cung_cap_id: number | null;
  so_luong_ton: number;
  don_vi: string;
  vi_tri_kho: string | null;
  ngay_cap_nhat_gan_nhat: string;
  created_at: string;
}

export interface KhoChiWithRelations extends KhoChi {
  mau_chi: {
    id: number;
    ma_mau_chi: string;
    ten_mau_chi: string;
    hex_color: string | null;
    loai_chi: { id: number; ma_loai_chi: string; ten_loai_chi: string } | null;
  } | null;
  nha_cung_cap_chi: { id: number; ma_ncc: string; ten_ncc: string } | null;
}

export type LoaiGiaoDich = "nhap" | "xuat";

export interface LichSuXuatNhapKho {
  id: number;
  kho_chi_id: number;
  loai_giao_dich: LoaiGiaoDich;
  so_luong: number;
  don_vi: string;
  bo_phan_nhan: string | null;
  nguoi_nhan_id: string | null;
  nguoi_thuc_hien_id: string;
  ngay_giao_dich: string;
  tham_chieu_don: string | null;
  ghi_chu: string | null;
  created_at: string;
}

export interface LichSuKhoWithRelations extends LichSuXuatNhapKho {
  kho_chi: KhoChiWithRelations | null;
}

export interface KhoChiFilters {
  mau_chi_id?: number;
  loai_chi_id?: number;
  nha_cung_cap_id?: number;
  search?: string;
}

export interface LichSuKhoFilters {
  loai_giao_dich?: LoaiGiaoDich;
  bo_phan_nhan?: string;
  from_date?: string;
  to_date?: string;
}

