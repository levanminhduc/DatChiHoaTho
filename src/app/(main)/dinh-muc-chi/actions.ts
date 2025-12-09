"use server";

import { createClient } from "@/lib/supabase/server";
import { dinhMucChiSchema, type DinhMucChiInput } from "@/lib/validators";
import type { DinhMucChiWithRelations } from "@/types";
import { revalidatePath } from "next/cache";

export async function getDinhMucChiList(search?: string, page = 1, pageSize = 10) {
  const supabase = await createClient();
  let query = supabase
    .from("dinh_muc_chi")
    .select(`*, loai_chi(id, ma_loai_chi, ten_loai_chi), mau_chi(id, ma_mau_chi, ten_mau_chi, hex_color), don_hang_po(id, po_so, ten_san_pham)`, { count: "exact" })
    .order("created_at", { ascending: false });

  if (search) {
    query = query.ilike("ma_hang", `%${search}%`);
  }

  const from = (page - 1) * pageSize;
  query = query.range(from, from + pageSize - 1);

  const { data, count, error } = await query;
  if (error) throw error;

  return { data: data as DinhMucChiWithRelations[], total: count || 0, page, pageSize };
}

export async function createDinhMucChi(input: DinhMucChiInput) {
  const parsed = dinhMucChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const supabase = await createClient();
  const { error } = await supabase.from("dinh_muc_chi").insert(parsed.data);

  if (error) throw error;
  revalidatePath("/dinh-muc-chi");
}

export async function updateDinhMucChi(id: number, input: DinhMucChiInput) {
  const parsed = dinhMucChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");

  const supabase = await createClient();
  const { error } = await supabase.from("dinh_muc_chi").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);

  if (error) throw error;
  revalidatePath("/dinh-muc-chi");
}

export async function deleteDinhMucChi(id: number) {
  const supabase = await createClient();
  const { error } = await supabase.from("dinh_muc_chi").delete().eq("id", id);

  if (error) throw error;
  revalidatePath("/dinh-muc-chi");
}

