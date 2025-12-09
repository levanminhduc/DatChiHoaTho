"use client";

import { useState, useEffect, useCallback } from "react";
import { DinhMucChiTable } from "@/components/tables/DinhMucChiTable";
import { DinhMucChiForm } from "@/components/forms/DinhMucChiForm";
import { getDinhMucChiList, createDinhMucChi, updateDinhMucChi, deleteDinhMucChi } from "./actions";
import type { DinhMucChiWithRelations } from "@/types";
import type { DinhMucChiInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";

export default function DinhMucChiPage() {
  const [data, setData] = useState<DinhMucChiWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<DinhMucChiWithRelations | null>(null);
  const [deleteItem, setDeleteItem] = useState<DinhMucChiWithRelations | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const result = await getDinhMucChiList(search, page);
      setData(result.data);
      setTotal(result.total);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, [search, page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleCreate = async (input: DinhMucChiInput) => {
    try {
      await createDinhMucChi(input);
      toast.success("Thêm thành công");
      fetchData();
    } catch {
      toast.error("Lỗi thêm định mức");
    }
  };

  const handleUpdate = async (input: DinhMucChiInput) => {
    if (!editItem) return;
    try {
      await updateDinhMucChi(editItem.id, input);
      toast.success("Cập nhật thành công");
      setEditItem(null);
      fetchData();
    } catch {
      toast.error("Lỗi cập nhật");
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    try {
      await deleteDinhMucChi(deleteItem.id);
      toast.success("Xóa thành công");
      setDeleteItem(null);
      fetchData();
    } catch {
      toast.error("Lỗi xóa");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Định mức chỉ</h1>
        <Button onClick={() => setFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Thêm định mức</Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Tìm theo mã hàng..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <DinhMucChiTable data={data} onEdit={(item) => setEditItem(item)} onDelete={(item) => setDeleteItem(item)} />

      {total > 10 && (
        <div className="flex justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Trước</Button>
          <span className="flex items-center px-4 text-sm">Trang {page} / {Math.ceil(total / 10)}</span>
          <Button variant="outline" size="sm" disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)}>Sau</Button>
        </div>
      )}

      <DinhMucChiForm open={formOpen} onClose={() => setFormOpen(false)} onSubmit={handleCreate} mode="create" />
      <DinhMucChiForm open={!!editItem} onClose={() => setEditItem(null)} onSubmit={handleUpdate} defaultValues={editItem || undefined} mode="edit" />

      <AlertDialog open={!!deleteItem} onOpenChange={() => setDeleteItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
            <AlertDialogDescription>Bạn có chắc muốn xóa định mức cho mã hàng "{deleteItem?.ma_hang}"?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Xóa</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

