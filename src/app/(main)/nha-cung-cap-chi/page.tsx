"use client";

import { useState, useEffect, useCallback } from "react";
import { NhaCungCapTable } from "@/components/tables/NhaCungCapTable";
import { LoaiChiTable } from "@/components/tables/LoaiChiTable";
import { MauChiTable } from "@/components/tables/MauChiTable";
import { NhaCungCapForm } from "@/components/forms/NhaCungCapForm";
import { LoaiChiForm } from "@/components/forms/LoaiChiForm";
import { MauChiForm } from "@/components/forms/MauChiForm";
import { getNhaCungCapList, createNhaCungCap, updateNhaCungCap, deleteNhaCungCap, getLoaiChiList, createLoaiChi, updateLoaiChi, deleteLoaiChi, getMauChiList, createMauChi, updateMauChi, deleteMauChi } from "./actions";
import type { NhaCungCapChi, LoaiChi, MauChi } from "@/types";
import type { NhaCungCapChiInput, LoaiChiInput, MauChiInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function NhaCungCapChiPage() {
  const [nccData, setNccData] = useState<NhaCungCapChi[]>([]);
  const [loaiData, setLoaiData] = useState<LoaiChi[]>([]);
  const [mauData, setMauData] = useState<MauChi[]>([]);
  const [nccFormOpen, setNccFormOpen] = useState(false);
  const [loaiFormOpen, setLoaiFormOpen] = useState(false);
  const [mauFormOpen, setMauFormOpen] = useState(false);
  const [editNcc, setEditNcc] = useState<NhaCungCapChi | null>(null);
  const [editLoai, setEditLoai] = useState<LoaiChi | null>(null);
  const [editMau, setEditMau] = useState<MauChi | null>(null);
  const [deleteItem, setDeleteItem] = useState<{ type: "ncc" | "loai" | "mau"; item: NhaCungCapChi | LoaiChi | MauChi } | null>(null);

  const fetchAll = useCallback(async () => {
    try {
      const [ncc, loai, mau] = await Promise.all([getNhaCungCapList(), getLoaiChiList(), getMauChiList()]);
      setNccData(ncc);
      setLoaiData(loai);
      setMauData(mau);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleCreateNcc = async (input: NhaCungCapChiInput) => { await createNhaCungCap(input); toast.success("Thêm thành công"); fetchAll(); };
  const handleUpdateNcc = async (input: NhaCungCapChiInput) => { if (editNcc) { await updateNhaCungCap(editNcc.id, input); toast.success("Cập nhật thành công"); setEditNcc(null); fetchAll(); } };
  const handleCreateLoai = async (input: LoaiChiInput) => { await createLoaiChi(input); toast.success("Thêm thành công"); fetchAll(); };
  const handleUpdateLoai = async (input: LoaiChiInput) => { if (editLoai) { await updateLoaiChi(editLoai.id, input); toast.success("Cập nhật thành công"); setEditLoai(null); fetchAll(); } };
  const handleCreateMau = async (input: MauChiInput) => { await createMauChi(input); toast.success("Thêm thành công"); fetchAll(); };
  const handleUpdateMau = async (input: MauChiInput) => { if (editMau) { await updateMauChi(editMau.id, input); toast.success("Cập nhật thành công"); setEditMau(null); fetchAll(); } };

  const handleDelete = async () => {
    if (!deleteItem) return;
    try {
      if (deleteItem.type === "ncc") await deleteNhaCungCap(deleteItem.item.id);
      else if (deleteItem.type === "loai") await deleteLoaiChi(deleteItem.item.id);
      else await deleteMauChi(deleteItem.item.id);
      toast.success("Xóa thành công");
      setDeleteItem(null);
      fetchAll();
    } catch {
      toast.error("Lỗi xóa");
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Nhà cung cấp & Danh mục chỉ</h1>
      <Tabs defaultValue="ncc">
        <TabsList>
          <TabsTrigger value="ncc">Nhà cung cấp</TabsTrigger>
          <TabsTrigger value="loai">Loại chỉ</TabsTrigger>
          <TabsTrigger value="mau">Màu chỉ</TabsTrigger>
        </TabsList>
        <TabsContent value="ncc" className="space-y-4">
          <div className="flex justify-end"><Button onClick={() => setNccFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Thêm NCC</Button></div>
          <NhaCungCapTable data={nccData} onEdit={setEditNcc} onDelete={(item) => setDeleteItem({ type: "ncc", item })} />
        </TabsContent>
        <TabsContent value="loai" className="space-y-4">
          <div className="flex justify-end"><Button onClick={() => setLoaiFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Thêm loại chỉ</Button></div>
          <LoaiChiTable data={loaiData} onEdit={setEditLoai} onDelete={(item) => setDeleteItem({ type: "loai", item })} />
        </TabsContent>
        <TabsContent value="mau" className="space-y-4">
          <div className="flex justify-end"><Button onClick={() => setMauFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Thêm màu chỉ</Button></div>
          <MauChiTable data={mauData} onEdit={setEditMau} onDelete={(item) => setDeleteItem({ type: "mau", item })} />
        </TabsContent>
      </Tabs>

      <NhaCungCapForm open={nccFormOpen} onClose={() => setNccFormOpen(false)} onSubmit={handleCreateNcc} mode="create" />
      <NhaCungCapForm open={!!editNcc} onClose={() => setEditNcc(null)} onSubmit={handleUpdateNcc} defaultValues={editNcc || undefined} mode="edit" />
      <LoaiChiForm open={loaiFormOpen} onClose={() => setLoaiFormOpen(false)} onSubmit={handleCreateLoai} mode="create" />
      <LoaiChiForm open={!!editLoai} onClose={() => setEditLoai(null)} onSubmit={handleUpdateLoai} defaultValues={editLoai || undefined} mode="edit" />
      <MauChiForm open={mauFormOpen} onClose={() => setMauFormOpen(false)} onSubmit={handleCreateMau} mode="create" loaiChis={loaiData} />
      <MauChiForm open={!!editMau} onClose={() => setEditMau(null)} onSubmit={handleUpdateMau} defaultValues={editMau || undefined} mode="edit" loaiChis={loaiData} />

      <AlertDialog open={!!deleteItem} onOpenChange={() => setDeleteItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
            <AlertDialogDescription>Bạn có chắc muốn xóa mục này?</AlertDialogDescription>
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

