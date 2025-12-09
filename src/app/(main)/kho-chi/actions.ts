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

  const { data: existingKho } = await supabase
    .from("kho_chi")
    .select("id, so_luong_ton")
    .eq("mau_chi_id", parsed.data.mau_chi_id)
    .eq("nha_cung_cap_id", parsed.data.nha_cung_cap_id)
    .single();

  let khoChiId: number;

  if (existingKho) {
    const newQty = Number(existingKho.so_luong_ton) + parsed.data.so_luong;
    const { error: updateError } = await supabase.from("kho_chi").update({ so_luong_ton: newQty, ngay_cap_nhat_gan_nhat: new Date().toISOString() }).eq("id", existingKho.id);
    if (updateError) throw updateError;
    khoChiId = existingKho.id;
  } else {
    const { data: newKho, error: insertError } = await supabase.from("kho_chi").insert({
      mau_chi_id: parsed.data.mau_chi_id,
      nha_cung_cap_id: parsed.data.nha_cung_cap_id,
      so_luong_ton: parsed.data.so_luong,
      don_vi: parsed.data.don_vi,
      ngay_cap_nhat_gan_nhat: new Date().toISOString(),
    }).select("id").single();
    if (insertError || !newKho) throw insertError || new Error("Lỗi tạo kho");
    khoChiId = newKho.id;
  }

  const { error: historyError } = await supabase.from("lich_su_xuat_nhap_kho").insert({
    kho_chi_id: khoChiId,
    loai_giao_dich: "nhap",
    so_luong: parsed.data.so_luong,
    don_vi: parsed.data.don_vi,
    nguoi_thuc_hien_id: session.employee_id,
    ngay_giao_dich: new Date().toISOString(),
    tham_chieu_don: parsed.data.tham_chieu_don,
    ghi_chu: parsed.data.ghi_chu,
  });
  if (historyError) throw historyError;

  revalidatePath("/kho-chi");
}

export async function xuatKho(input: XuatKhoInput) {
  const parsed = xuatKhoSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const session = await getSession();
  if (!session) throw new Error("Chưa đăng nhập");

  const supabase = await createClient();

  const { data: khoItem } = await supabase.from("kho_chi").select("id, so_luong_ton, don_vi").eq("id", parsed.data.kho_chi_id).single();
  if (!khoItem) throw new Error("Không tìm thấy mục kho");

  if (Number(khoItem.so_luong_ton) < parsed.data.so_luong) throw new Error("Số lượng tồn không đủ");

  const newQty = Number(khoItem.so_luong_ton) - parsed.data.so_luong;

  const { error: updateError } = await supabase.from("kho_chi").update({ so_luong_ton: newQty, ngay_cap_nhat_gan_nhat: new Date().toISOString() }).eq("id", parsed.data.kho_chi_id);
  if (updateError) throw updateError;

  const { error: historyError } = await supabase.from("lich_su_xuat_nhap_kho").insert({
    kho_chi_id: parsed.data.kho_chi_id,
    loai_giao_dich: "xuat",
    so_luong: parsed.data.so_luong,
    don_vi: khoItem.don_vi,
    bo_phan_nhan: parsed.data.bo_phan_nhan,
    nguoi_nhan_id: parsed.data.nguoi_nhan_id,
    nguoi_thuc_hien_id: session.employee_id,
    ngay_giao_dich: new Date().toISOString(),
    ghi_chu: parsed.data.ghi_chu,
  });
  if (historyError) throw historyError;

  revalidatePath("/kho-chi");
}

