"use client";

import { useCallback } from "react";
import { usePolling } from "@/hooks/use-polling";
import { useCurrentUser } from "@/hooks/use-current-user";
import { getStats, type DashboardStats } from "./actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Box, Warehouse, FileText } from "lucide-react";

const POLLING_INTERVAL = 60 * 1000;

export default function DashboardPage() {
  const { user } = useCurrentUser();

  const fetchStats = useCallback(() => getStats(), []);

  const { data: stats, isLoading } = usePolling<DashboardStats>(fetchStats, {
    interval: POLLING_INTERVAL,
  });

  const cards = [
    { title: "Đơn đặt chỉ", value: stats?.datChi ?? 0, icon: Package, color: "text-blue-600" },
    { title: "Đơn đặt thùng", value: stats?.datThung ?? 0, icon: Box, color: "text-orange-600" },
    { title: "Tổng tồn kho", value: stats?.tongTonKho ?? 0, icon: Warehouse, color: "text-green-600" },
    { title: "Đơn hàng PO", value: stats?.donHangPo ?? 0, icon: FileText, color: "text-purple-600" },
  ];

  if (isLoading && !stats) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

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

