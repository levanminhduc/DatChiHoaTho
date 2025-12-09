"use server";

import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session";
import { datChiSchema, type DatChiInput } from "@/lib/validators";
import type { DatChiWithRelations, DatChiFilters, DatChiTrangThai } from "@/types";
import { revalidatePath } from "next/cache";

function generateMaDon(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `DC-${date}-${random}`;
}

export async function getDatChiList(filters?: DatChiFilters, page = 1, pageSize = 10) {
  const supabase = await createClient();
  let query = supabase
    .from("dat_chi")
    .select(`*, nha_cung_cap_chi(id, ma_ncc, ten_ncc), loai_chi(id, ma_loai_chi, ten_loai_chi), mau_chi(id, ma_mau_chi, ten_mau_chi, hex_color)`, { count: "exact" })
    .order("created_at", { ascending: false });

  if (filters?.trang_thai) query = query.eq("trang_thai", filters.trang_thai);
  if (filters?.nha_cung_cap_id) query = query.eq("nha_cung_cap_id", filters.nha_cung_cap_id);
  if (filters?.from_date) query = query.gte("ngay_dat", filters.from_date);
  if (filters?.to_date) query = query.lte("ngay_dat", filters.to_date);
  if (filters?.search) query = query.ilike("ma_don_dat_chi", `%${filters.search}%`);

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, count, error } = await query;
  if (error) throw error;

  return { data: data as DatChiWithRelations[], total: count || 0, page, pageSize };
}

export async function getDatChiById(id: number) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("dat_chi")
    .select(`*, nha_cung_cap_chi(id, ma_ncc, ten_ncc), loai_chi(id, ma_loai_chi, ten_loai_chi), mau_chi(id, ma_mau_chi, ten_mau_chi, hex_color)`)
    .eq("id", id)
    .single();

  if (error) throw error;
  return data as DatChiWithRelations;
}

export async function createDatChi(input: DatChiInput) {
  const parsed = datChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const session = await getSession();
  if (!session) throw new Error("Chưa đăng nhập");

  const supabase = await createClient();
  const { error } = await supabase.from("dat_chi").insert({
    ...parsed.data,
    ma_don_dat_chi: generateMaDon(),
    employee_id: session.employee_id,
    ngay_dat: new Date().toISOString().slice(0, 10),
    trang_thai: "draft",
  });

  if (error) throw error;
  revalidatePath("/dat-chi");
}

export async function updateDatChi(id: number, input: DatChiInput) {
  const parsed = datChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const supabase = await createClient();
  const { error } = await supabase.from("dat_chi").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/dat-chi");
}

export async function updateDatChiStatus(id: number, trang_thai: DatChiTrangThai) {
  const supabase = await createClient();
  const { error } = await supabase.from("dat_chi").update({ trang_thai, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/dat-chi");
}

