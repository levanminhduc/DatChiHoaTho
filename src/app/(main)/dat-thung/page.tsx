"use client";

import { useState, useCallback, useEffect } from "react";
import { DatThungTable } from "@/components/tables/DatThungTable";
import { DatThungForm } from "@/components/forms/DatThungForm";
import { getDatThungList, createDatThung, updateDatThung } from "./actions";
import type { DatThungWithRelations, DatThungFilters, DatThungTrangThai } from "@/types";
import type { DatThungInput } from "@/lib/validators";
import { usePolling } from "@/hooks/use-polling";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";

const statusOptions = [
  { value: "all", label: "Tất cả trạng thái" },
  { value: "draft", label: "Nháp" },
  { value: "pending", label: "Chờ duyệt" },
  { value: "approved", label: "Đã duyệt" },
  { value: "ordered", label: "Đã đặt" },
  { value: "received", label: "Đã nhận" },
  { value: "cancelled", label: "Đã hủy" },
];

const POLLING_INTERVAL = 30 * 1000;

export default function DatThungPage() {
  const [data, setData] = useState<DatThungWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<DatThungFilters>({});
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<DatThungWithRelations | null>(null);

  const isFormOpen = formOpen || !!editItem;

  const fetchData = useCallback(async () => {
    const result = await getDatThungList({ ...filters, search }, page);
    setData(result.data);
    setTotal(result.total);
    return result;
  }, [filters, search, page]);

  const { refetch, pause, resume } = usePolling(fetchData, {
    interval: POLLING_INTERVAL,
    enabled: !isFormOpen,
  });

  useEffect(() => {
    if (isFormOpen) pause();
    else resume();
  }, [isFormOpen, pause, resume]);

  const handleCreate = async (input: DatThungInput) => {
    try {
      await createDatThung(input);
      toast.success("Tạo đơn thành công");
      refetch();
    } catch {
      toast.error("Lỗi tạo đơn");
    }
  };

  const handleUpdate = async (input: DatThungInput) => {
    if (!editItem) return;
    try {
      await updateDatThung(editItem.id, input);
      toast.success("Cập nhật thành công");
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Lỗi cập nhật");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Đơn đặt thùng</h1>
        <Button onClick={() => setFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tạo đơn</Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Tìm mã đơn..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filters.trang_thai || "all"} onValueChange={(v) => setFilters((f) => ({ ...f, trang_thai: v === "all" ? undefined : v as DatThungTrangThai }))}>
          <SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="Trạng thái" /></SelectTrigger>
          <SelectContent>
            {statusOptions.map((opt) => (<SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>

      <DatThungTable data={data} onEdit={(item) => setEditItem(item)} onView={(item) => setEditItem(item)} />

      {total > 10 && (
        <div className="flex justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Trước</Button>
          <span className="flex items-center px-4 text-sm">Trang {page} / {Math.ceil(total / 10)}</span>
          <Button variant="outline" size="sm" disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)}>Sau</Button>
        </div>
      )}

      <DatThungForm open={formOpen} onClose={() => setFormOpen(false)} onSubmit={handleCreate} mode="create" />
      <DatThungForm open={!!editItem} onClose={() => setEditItem(null)} onSubmit={handleUpdate} defaultValues={editItem || undefined} mode="edit" />
    </div>
  );
}

