"use server";

import { createClient } from "@/lib/supabase/server";

export interface DashboardStats {
  datChi: number;
  datThung: number;
  tongTonKho: number;
  donHangPo: number;
}

export async function getStats(): Promise<DashboardStats> {
  const supabase = await createClient();
  
  const [datChiRes, datThungRes, khoChiRes, poRes] = await Promise.all([
    supabase.from("dat_chi").select("*", { count: "exact", head: true }),
    supabase.from("dat_thung").select("*", { count: "exact", head: true }),
    supabase.from("kho_chi").select("so_luong_ton"),
    supabase.from("don_hang_po").select("*", { count: "exact", head: true }),
  ]);

  const tongTonKho = khoChiRes.data?.reduce((sum, item) => sum + (Number(item.so_luong_ton) || 0), 0) || 0;

  return {
    datChi: datChiRes.count || 0,
    datThung: datThungRes.count || 0,
    tongTonKho,
    donHangPo: poRes.count || 0,
  };
}

