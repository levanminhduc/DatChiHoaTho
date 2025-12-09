export interface DinhMucChi {
  id: number;
  ma_hang: string;
  po_id: number | null;
  loai_chi_id: number | null;
  mau_chi_id: number | null;
  dinh_muc_tren_1_san_pham: number;
  don_vi: string;
  ghi_chu: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface DinhMucChiWithRelations extends DinhMucChi {
  don_hang_po: { id: number; po_so: string; ten_san_pham: string | null } | null;
  loai_chi: { id: number; ma_loai_chi: string; ten_loai_chi: string } | null;
  mau_chi: { id: number; ma_mau_chi: string; ten_mau_chi: string; hex_color: string | null } | null;
}

export interface DinhMucChiFilters {
  ma_hang?: string;
  po_id?: number;
  loai_chi_id?: number;
  search?: string;
}

