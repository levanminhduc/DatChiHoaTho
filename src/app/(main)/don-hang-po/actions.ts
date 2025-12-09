"use server";

import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session";
import { donHangPoSchema, khachHangSchema, type DonHangPoInput, type KhachHangInput } from "@/lib/validators";
import type { DonHangPoWithRelations, KhachHang, DonHangPoTrangThai } from "@/types";
import { revalidatePath } from "next/cache";

export async function getDonHangPoList(search?: string, page = 1, pageSize = 10) {
  const supabase = await createClient();
  let query = supabase
    .from("don_hang_po")
    .select(`*, khach_hang(id, ma_khach_hang, ten_khach_hang)`, { count: "exact" })
    .order("created_at", { ascending: false });

  if (search) {
    query = query.or(`so_po.ilike.%${search}%,ma_hang.ilike.%${search}%`);
  }

  const from = (page - 1) * pageSize;
  query = query.range(from, from + pageSize - 1);

  const { data, count, error } = await query;
  if (error) throw error;

  return { data: data as DonHangPoWithRelations[], total: count || 0, page, pageSize };
}

export async function createDonHangPo(input: DonHangPoInput) {
  const parsed = donHangPoSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const session = await getSession();
  if (!session) throw new Error("Chưa đăng nhập");

  const supabase = await createClient();
  const { error } = await supabase.from("don_hang_po").insert({
    ...parsed.data,
    employee_id: session.employee_id,
    trang_thai: "draft",
  });

  if (error) throw error;
  revalidatePath("/don-hang-po");
}

export async function updateDonHangPo(id: number, input: DonHangPoInput) {
  const parsed = donHangPoSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const supabase = await createClient();
  const { error } = await supabase.from("don_hang_po").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/don-hang-po");
}

export async function updateDonHangPoStatus(id: number, trang_thai: DonHangPoTrangThai) {
  const supabase = await createClient();
  const { error } = await supabase.from("don_hang_po").update({ trang_thai, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/don-hang-po");
}

export async function getKhachHangList() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("khach_hang").select("*").order("ten_khach_hang");
  if (error) throw error;
  return data as KhachHang[];
}

export async function createKhachHang(input: KhachHangInput) {
  const parsed = khachHangSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("khach_hang").insert(parsed.data);
  if (error) throw error;
  revalidatePath("/don-hang-po");
}

export async function updateKhachHang(id: number, input: KhachHangInput) {
  const parsed = khachHangSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("khach_hang").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
  revalidatePath("/don-hang-po");
}

export async function deleteKhachHang(id: number) {
  const supabase = await createClient();
  const { error } = await supabase.from("khach_hang").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/don-hang-po");
}

