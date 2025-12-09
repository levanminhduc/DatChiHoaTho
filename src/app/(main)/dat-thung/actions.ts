"use server";

import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session";
import { datThungSchema, type DatThungInput } from "@/lib/validators";
import type { DatThungWithRelations, DatThungFilters, DatThungTrangThai } from "@/types";
import { revalidatePath } from "next/cache";

function generateMaDon(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `DT-${date}-${random}`;
}

export async function getDatThungList(filters?: DatThungFilters, page = 1, pageSize = 10) {
  const supabase = await createClient();
  let query = supabase
    .from("dat_thung")
    .select(`*, nha_cung_cap_thung(id, ma_ncc, ten_ncc), loai_thung(id, ma_loai_thung, ten_loai_thung)`, { count: "exact" })
    .order("created_at", { ascending: false });

  if (filters?.trang_thai) query = query.eq("trang_thai", filters.trang_thai);
  if (filters?.nha_cung_cap_id) query = query.eq("nha_cung_cap_id", filters.nha_cung_cap_id);
  if (filters?.from_date) query = query.gte("ngay_dat", filters.from_date);
  if (filters?.to_date) query = query.lte("ngay_dat", filters.to_date);
  if (filters?.search) query = query.ilike("ma_don_dat_thung", `%${filters.search}%`);

  const from = (page - 1) * pageSize;
  query = query.range(from, from + pageSize - 1);

  const { data, count, error } = await query;
  if (error) throw error;

  return { data: data as DatThungWithRelations[], total: count || 0, page, pageSize };
}

export async function createDatThung(input: DatThungInput) {
  const parsed = datThungSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const session = await getSession();
  if (!session) throw new Error("Chưa đăng nhập");

  const supabase = await createClient();
  const { error } = await supabase.from("dat_thung").insert({
    ...parsed.data,
    ma_don_dat_thung: generateMaDon(),
    employee_id: session.employee_id,
    ngay_dat: new Date().toISOString().slice(0, 10),
    trang_thai: "draft",
  });

  if (error) throw error;
  revalidatePath("/dat-thung");
}

export async function updateDatThung(id: number, input: DatThungInput) {
  const parsed = datThungSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const supabase = await createClient();
  const { error } = await supabase.from("dat_thung").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/dat-thung");
}

export async function updateDatThungStatus(id: number, trang_thai: DatThungTrangThai) {
  const supabase = await createClient();
  const { error } = await supabase.from("dat_thung").update({ trang_thai, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/dat-thung");
}

