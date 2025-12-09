"use client";

import { useState, useEffect, useCallback } from "react";
import { DatThungTable } from "@/components/tables/DatThungTable";
import { getDatThungList } from "../actions";
import type { DatThungWithRelations } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { toast } from "sonner";

const statusOptions = [
  { value: "all", label: "Tất cả" },
  { value: "received", label: "Đã nhận" },
  { value: "cancelled", label: "Đã hủy" },
];

export default function LichSuDatThungPage() {
  const [data, setData] = useState<DatThungWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<"received" | "cancelled" | undefined>(undefined);
  const [search, setSearch] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const statusFilter = status || undefined;
      const filters = statusFilter ? { trang_thai: statusFilter, search } : { trang_thai: "received" as const, search };
      const result = await getDatThungList(filters, page);
      
      let filteredData = result.data;
      if (!status) {
        const cancelledResult = await getDatThungList({ trang_thai: "cancelled", search }, page);
        filteredData = [...result.data, ...cancelledResult.data];
      }
      
      setData(filteredData);
      setTotal(result.total);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, [status, search, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Lịch sử đặt thùng</h1>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Tìm mã đơn..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={status || "all"} onValueChange={(v) => setStatus(v === "all" ? undefined : v as "received" | "cancelled")}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DatThungTable data={data} onEdit={() => {}} onView={() => {}} />

      {total > 10 && (
        <div className="flex justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            Trước
          </Button>
          <span className="flex items-center px-4 text-sm">
            Trang {page} / {Math.ceil(total / 10)}
          </span>
          <Button variant="outline" size="sm" disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)}>
            Sau
          </Button>
        </div>
      )}
    </div>
  );
}

