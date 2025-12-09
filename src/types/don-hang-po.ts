export type DonHangPoTrangThai = "pending" | "in_production" | "completed" | "shipped" | "cancelled";

export interface KhachHang {
  id: number;
  ma_khach_hang: string;
  ten_khach_hang: string;
  dia_chi: string | null;
  so_dien_thoai: string | null;
  email: string | null;
  nguoi_lien_he: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DonHangPo {
  id: number;
  po_so: string;
  khach_hang_id: number | null;
  ma_hang: string;
  ten_san_pham: string | null;
  so_luong: number;
  don_vi: string;
  ngay_dat: string;
  ngay_giao_du_kien: string | null;
  trang_thai: DonHangPoTrangThai;
  ghi_chu: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface DonHangPoWithRelations extends DonHangPo {
  khach_hang: { id: number; ma_khach_hang: string; ten_khach_hang: string } | null;
}

export interface DonHangPoFilters {
  trang_thai?: DonHangPoTrangThai;
  khach_hang_id?: number;
  from_date?: string;
  to_date?: string;
  search?: string;
}

