export interface MauChi {
  id: number;
  loai_chi_id: number | null;
  ma_mau_chi: string;
  ten_mau_chi: string;
  hex_color: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MauChiWithLoaiChi extends MauChi {
  loai_chi: {
    id: number;
    ma_loai_chi: string;
    ten_loai_chi: string;
  } | null;
}

