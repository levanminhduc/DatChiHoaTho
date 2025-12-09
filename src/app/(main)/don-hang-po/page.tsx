"use client";

import { useState, useEffect, useCallback } from "react";
import { DonHangPoTable } from "@/components/tables/DonHangPoTable";
import { KhachHangTable } from "@/components/tables/KhachHangTable";
import { DonHangPoForm } from "@/components/forms/DonHangPoForm";
import { KhachHangForm } from "@/components/forms/KhachHangForm";
import { getDonHangPoList, createDonHangPo, updateDonHangPo, getKhachHangList, createKhachHang, updateKhachHang, deleteKhachHang } from "./actions";
import type { DonHangPoWithRelations, KhachHang } from "@/types";
import type { DonHangPoInput, KhachHangInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";

export default function DonHangPoPage() {
  const [poData, setPoData] = useState<DonHangPoWithRelations[]>([]);
  const [khData, setKhData] = useState<KhachHang[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [poFormOpen, setPoFormOpen] = useState(false);
  const [khFormOpen, setKhFormOpen] = useState(false);
  const [editPo, setEditPo] = useState<DonHangPoWithRelations | null>(null);
  const [editKh, setEditKh] = useState<KhachHang | null>(null);
  const [deleteKh, setDeleteKh] = useState<KhachHang | null>(null);

  const fetchPo = useCallback(async () => {
    try {
      const result = await getDonHangPoList(search, page);
      setPoData(result.data);
      setTotal(result.total);
    } catch {
      toast.error("Lỗi tải dữ liệu");
    }
  }, [search, page]);

  const fetchKh = useCallback(async () => {
    try {
      const data = await getKhachHangList();
      setKhData(data);
    } catch {
      toast.error("Lỗi tải khách hàng");
    }
  }, []);

  useEffect(() => { fetchPo(); }, [fetchPo]);
  useEffect(() => { fetchKh(); }, [fetchKh]);

  const handleCreatePo = async (input: DonHangPoInput) => { await createDonHangPo(input); toast.success("Tạo thành công"); fetchPo(); };
  const handleUpdatePo = async (input: DonHangPoInput) => { if (editPo) { await updateDonHangPo(editPo.id, input); toast.success("Cập nhật thành công"); setEditPo(null); fetchPo(); } };
  const handleCreateKh = async (input: KhachHangInput) => { await createKhachHang(input); toast.success("Thêm thành công"); fetchKh(); };
  const handleUpdateKh = async (input: KhachHangInput) => { if (editKh) { await updateKhachHang(editKh.id, input); toast.success("Cập nhật thành công"); setEditKh(null); fetchKh(); } };
  const handleDeleteKh = async () => { if (deleteKh) { await deleteKhachHang(deleteKh.id); toast.success("Xóa thành công"); setDeleteKh(null); fetchKh(); } };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Đơn hàng PO</h1>
      <Tabs defaultValue="po">
        <TabsList>
          <TabsTrigger value="po">Đơn hàng PO</TabsTrigger>
          <TabsTrigger value="kh">Khách hàng</TabsTrigger>
        </TabsList>
        <TabsContent value="po" className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Tìm số PO, mã hàng..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button onClick={() => setPoFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tạo PO</Button>
          </div>
          <DonHangPoTable data={poData} onEdit={setEditPo} onView={setEditPo} />
          {total > 10 && (
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Trước</Button>
              <span className="flex items-center px-4 text-sm">Trang {page} / {Math.ceil(total / 10)}</span>
              <Button variant="outline" size="sm" disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)}>Sau</Button>
            </div>
          )}
        </TabsContent>
        <TabsContent value="kh" className="space-y-4">
          <div className="flex justify-end"><Button onClick={() => setKhFormOpen(true)}><Plus className="mr-2 h-4 w-4" /> Thêm khách hàng</Button></div>
          <KhachHangTable data={khData} onEdit={setEditKh} onDelete={setDeleteKh} />
        </TabsContent>
      </Tabs>

      <DonHangPoForm open={poFormOpen} onClose={() => setPoFormOpen(false)} onSubmit={handleCreatePo} mode="create" />
      <DonHangPoForm open={!!editPo} onClose={() => setEditPo(null)} onSubmit={handleUpdatePo} defaultValues={editPo || undefined} mode="edit" />
      <KhachHangForm open={khFormOpen} onClose={() => setKhFormOpen(false)} onSubmit={handleCreateKh} mode="create" />
      <KhachHangForm open={!!editKh} onClose={() => setEditKh(null)} onSubmit={handleUpdateKh} defaultValues={editKh || undefined} mode="edit" />

      <AlertDialog open={!!deleteKh} onOpenChange={() => setDeleteKh(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
            <AlertDialogDescription>Bạn có chắc muốn xóa khách hàng "{deleteKh?.ten_khach_hang}"?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteKh} className="bg-destructive text-destructive-foreground">Xóa</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

