"use server";

import { createClient } from "@/lib/supabase/server";
import { nhaCungCapChiSchema, loaiChiSchema, mauChiSchema, type NhaCungCapChiInput, type LoaiChiInput, type MauChiInput } from "@/lib/validators";
import type { NhaCungCapChi, LoaiChi, MauChi } from "@/types";
import { revalidatePath } from "next/cache";

export async function getNhaCungCapList() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("nha_cung_cap_chi").select("*").order("ten_ncc");
  if (error) throw error;
  return data as NhaCungCapChi[];
}

export async function createNhaCungCap(input: NhaCungCapChiInput) {
  const parsed = nhaCungCapChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("nha_cung_cap_chi").insert(parsed.data);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function updateNhaCungCap(id: number, input: NhaCungCapChiInput) {
  const parsed = nhaCungCapChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("nha_cung_cap_chi").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function deleteNhaCungCap(id: number) {
  const supabase = await createClient();
  const { error } = await supabase.from("nha_cung_cap_chi").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function getLoaiChiList() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("loai_chi").select("*").order("ten_loai_chi");
  if (error) throw error;
  return data as LoaiChi[];
}

export async function createLoaiChi(input: LoaiChiInput) {
  const parsed = loaiChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("loai_chi").insert(parsed.data);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function updateLoaiChi(id: number, input: LoaiChiInput) {
  const parsed = loaiChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("loai_chi").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function deleteLoaiChi(id: number) {
  const supabase = await createClient();
  const { error } = await supabase.from("loai_chi").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function getMauChiList() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("mau_chi").select("*").order("ten_mau_chi");
  if (error) throw error;
  return data as MauChi[];
}

export async function createMauChi(input: MauChiInput) {
  const parsed = mauChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("mau_chi").insert(parsed.data);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function updateMauChi(id: number, input: MauChiInput) {
  const parsed = mauChiSchema.safeParse(input);
  if (!parsed.success) throw new Error("Dữ liệu không hợp lệ");
  const supabase = await createClient();
  const { error } = await supabase.from("mau_chi").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

export async function deleteMauChi(id: number) {
  const supabase = await createClient();
  const { error } = await supabase.from("mau_chi").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/nha-cung-cap-chi");
}

