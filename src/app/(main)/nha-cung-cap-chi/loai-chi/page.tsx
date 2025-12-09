"use client";

import { useState, useEffect, useCallback } from "react";
import { LoaiChiTable } from "@/components/tables/LoaiChiTable";
import { LoaiChiForm } from "@/components/forms/LoaiChiForm";
import { getLoaiChiList, createLoaiChi, updateLoaiChi, deleteLoaiChi } from "../actions";
import type { LoaiChi } from "@/types";
import type { LoaiChiInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function LoaiChiPage() {
  const [data, setData] = useState<LoaiChi[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<LoaiChi | null>(null);
  const [deleteItem, setDeleteItem] = useState<LoaiChi | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const result = await getLoaiChiList();
      setData(result);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreate = async (input: LoaiChiInput) => {
    try {
      await createLoaiChi(input);
      toast.success("Thêm loại chỉ thành công");
      setFormOpen(false);
      fetchData();
    } catch {
      toast.error("Lỗi thêm loại chỉ");
    }
  };

  const handleUpdate = async (input: LoaiChiInput) => {
    if (!editItem) return;
    try {
      await updateLoaiChi(editItem.id, input);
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
      await deleteLoaiChi(deleteItem.id);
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
        <h1 className="text-2xl font-bold">Loại chỉ</h1>
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Thêm loại chỉ
        </Button>
      </div>

      <LoaiChiTable data={data} onEdit={setEditItem} onDelete={setDeleteItem} />

      <LoaiChiForm open={formOpen} onClose={() => setFormOpen(false)} onSubmit={handleCreate} mode="create" />
      <LoaiChiForm open={!!editItem} onClose={() => setEditItem(null)} onSubmit={handleUpdate} defaultValues={editItem || undefined} mode="edit" />

      <AlertDialog open={!!deleteItem} onOpenChange={() => setDeleteItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
            <AlertDialogDescription>Bạn có chắc muốn xóa loại chỉ này?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

