"use server";

import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session";
import { nhapKhoSchema, xuatKhoSchema, type NhapKhoInput, type XuatKhoInput } from "@/lib/validators";
import type { KhoChiWithRelations, LichSuKhoWithRelations } from "@/types";
import { revalidatePath } from "next/cache";

export async function getKhoChiList(search?: string) {
  const supabase = await createClient();
  let query = supabase
    .from("kho_chi")
    .select(`*, mau_chi(id, ma_mau_chi, ten_mau_chi, hex_color, loai_chi(id, ma_loai_chi, ten_loai_chi)), nha_cung_cap_chi(id, ma_ncc, ten_ncc)`)
    .order("ngay_cap_nhat_gan_nhat", { ascending: false });

  if (search) {
    query = query.or(`mau_chi.ten_mau_chi.ilike.%${search}%,mau_chi.loai_chi.ten_loai_chi.ilike.%${search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;

  return data as KhoChiWithRelations[];
}

export async function getLichSuKho(search?: string, page = 1, pageSize = 20) {
  const supabase = await createClient();
  const from = (page - 1) * pageSize;

  let query = supabase
    .from("lich_su_xuat_nhap_kho")
    .select(`*, kho_chi(id, mau_chi(id, ten_mau_chi, hex_color, loai_chi(id, ma_loai_chi, ten_loai_chi)), nha_cung_cap_chi(id, ma_ncc, ten_ncc))`, { count: "exact" })
    .order("created_at", { ascending: false });

  if (search) {
    query = query.or(`loai_giao_dich.ilike.%${search}%,ghi_chu.ilike.%${search}%`);
  }

  query = query.range(from, from + pageSize - 1);

  const { data, count, error } = await query;
  if (error) throw error;

  return { data: data as LichSuKhoWithRelations[], total: count || 0, page, pageSize };
}

export async function nhapKho(input: NhapKhoInput) {
  const parsed = nhapKhoSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const session = await getSession();
  if (!session) throw new Error("Chưa đăng nhập");

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("nhap_kho_safe", {
    p_mau_chi_id: parsed.data.mau_chi_id,
    p_nha_cung_cap_id: parsed.data.nha_cung_cap_id,
    p_so_luong: parsed.data.so_luong,
    p_don_vi: parsed.data.don_vi,
    p_nguoi_thuc_hien_id: session.employee_id,
    p_tham_chieu_don: parsed.data.tham_chieu_don || null,
    p_ghi_chu: parsed.data.ghi_chu || null,
  });

  if (error) throw error;

  const result = data as { success: boolean; error?: string };
  if (!result.success) {
    throw new Error(result.error || "Lỗi nhập kho");
  }

  revalidatePath("/kho-chi");
}

export async function xuatKho(input: XuatKhoInput) {
  const parsed = xuatKhoSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const session = await getSession();
  if (!session) throw new Error("Chưa đăng nhập");

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("xuat_kho_safe", {
    p_kho_chi_id: parsed.data.kho_chi_id,
    p_so_luong: parsed.data.so_luong,
    p_bo_phan_nhan: parsed.data.bo_phan_nhan,
    p_nguoi_nhan_id: parsed.data.nguoi_nhan_id,
    p_nguoi_thuc_hien_id: session.employee_id,
    p_ghi_chu: parsed.data.ghi_chu || null,
  });

  if (error) throw error;

  const result = data as { success: boolean; error?: string };
  if (!result.success) {
    throw new Error(result.error || "Lỗi xuất kho");
  }

  revalidatePath("/kho-chi");
}

