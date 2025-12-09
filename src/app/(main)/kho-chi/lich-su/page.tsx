"use client";

import { useState, useEffect, useCallback } from "react";
import { LichSuKhoTable } from "@/components/tables/LichSuKhoTable";
import { getLichSuKho } from "../actions";
import type { LichSuKhoWithRelations } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { toast } from "sonner";

export default function LichSuKhoPage() {
  const [data, setData] = useState<LichSuKhoWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const result = await getLichSuKho(search, page);
      setData(result.data);
      setTotal(result.total);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, [search, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Lịch sử xuất nhập kho</h1>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Tìm theo mã, loại giao dịch..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <LichSuKhoTable data={data} />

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

