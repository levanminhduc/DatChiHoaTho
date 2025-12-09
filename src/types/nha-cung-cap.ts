export interface NhaCungCapChi {
  id: number;
  ma_ncc: string;
  ten_ncc: string;
  dia_chi: string | null;
  so_dien_thoai: string | null;
  email: string | null;
  nguoi_lien_he: string | null;
  ghi_chu: string | null;
  trang_thai: string;
  created_at: string;
  updated_at: string;
}

export interface NhaCungCapThung {
  id: number;
  ma_ncc: string;
  ten_ncc: string;
  dia_chi: string | null;
  so_dien_thoai: string | null;
  email: string | null;
  nguoi_lien_he: string | null;
  trang_thai: string;
  created_at: string;
  updated_at: string;
}

export interface MauChiNhaCungCap {
  id: number;
  mau_chi_id: number;
  nha_cung_cap_id: number;
  ma_san_pham_ncc: string | null;
  gia_moi_don_vi: number | null;
  don_vi: string;
  lead_time_ngay: number | null;
  ngay_cap_nhat_gia: string;
  created_at: string;
}

