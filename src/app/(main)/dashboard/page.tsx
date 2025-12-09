import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Box, Warehouse, FileText } from "lucide-react";

async function getStats() {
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

export default async function DashboardPage() {
  const user = await getSession();
  const stats = await getStats();

  const cards = [
    { title: "Đơn đặt chỉ", value: stats.datChi, icon: Package, color: "text-blue-600" },
    { title: "Đơn đặt thùng", value: stats.datThung, icon: Box, color: "text-orange-600" },
    { title: "Tổng tồn kho", value: stats.tongTonKho, icon: Warehouse, color: "text-green-600" },
    { title: "Đơn hàng PO", value: stats.donHangPo, icon: FileText, color: "text-purple-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Xin chào, {user?.full_name || "Nhân viên"}</h1>
        <p className="text-muted-foreground">{user?.chuc_vu} - {user?.department}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value.toLocaleString()}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

