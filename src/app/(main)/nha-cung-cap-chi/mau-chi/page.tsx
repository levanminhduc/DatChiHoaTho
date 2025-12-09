"use client";

import { useState, useEffect, useCallback } from "react";
import { MauChiTable } from "@/components/tables/MauChiTable";
import { MauChiForm } from "@/components/forms/MauChiForm";
import { getLoaiChiList, getMauChiList, createMauChi, updateMauChi, deleteMauChi } from "../actions";
import type { LoaiChi, MauChi } from "@/types";
import type { MauChiInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function MauChiPage() {
  const [data, setData] = useState<MauChi[]>([]);
  const [loaiChis, setLoaiChis] = useState<LoaiChi[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<MauChi | null>(null);
  const [deleteItem, setDeleteItem] = useState<MauChi | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [mauResult, loaiResult] = await Promise.all([getMauChiList(), getLoaiChiList()]);
      setData(mauResult);
      setLoaiChis(loaiResult);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreate = async (input: MauChiInput) => {
    try {
      await createMauChi(input);
      toast.success("Thêm màu chỉ thành công");
      setFormOpen(false);
      fetchData();
    } catch {
      toast.error("Lỗi thêm màu chỉ");
    }
  };

  const handleUpdate = async (input: MauChiInput) => {
    if (!editItem) return;
    try {
      await updateMauChi(editItem.id, input);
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
      await deleteMauChi(deleteItem.id);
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
        <h1 className="text-2xl font-bold">Màu chỉ</h1>
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Thêm màu chỉ
        </Button>
      </div>

      <MauChiTable data={data} onEdit={setEditItem} onDelete={setDeleteItem} />

      <MauChiForm open={formOpen} onClose={() => setFormOpen(false)} onSubmit={handleCreate} mode="create" loaiChis={loaiChis} />
      <MauChiForm open={!!editItem} onClose={() => setEditItem(null)} onSubmit={handleUpdate} defaultValues={editItem || undefined} mode="edit" loaiChis={loaiChis} />

      <AlertDialog open={!!deleteItem} onOpenChange={() => setDeleteItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
            <AlertDialogDescription>Bạn có chắc muốn xóa màu chỉ này?</AlertDialogDescription>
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

