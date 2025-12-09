"use client";

import { useState, useEffect, useCallback } from "react";
import { KhoChiTable } from "@/components/tables/KhoChiTable";
import { LichSuKhoTable } from "@/components/tables/LichSuKhoTable";
import { NhapKhoForm } from "@/components/forms/NhapKhoForm";
import { XuatKhoForm } from "@/components/forms/XuatKhoForm";
import { getKhoChiList, getLichSuKho, nhapKho, xuatKho } from "./actions";
import type { KhoChiWithRelations, LichSuKhoWithRelations } from "@/types";
import type { NhapKhoInput, XuatKhoInput } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { toast } from "sonner";

export default function KhoChiPage() {
  const [khoData, setKhoData] = useState<KhoChiWithRelations[]>([]);
  const [lichSuData, setLichSuData] = useState<LichSuKhoWithRelations[]>([]);
  const [search, setSearch] = useState("");
  const [nhapItem, setNhapItem] = useState<KhoChiWithRelations | null>(null);
  const [xuatItem, setXuatItem] = useState<KhoChiWithRelations | null>(null);

  const fetchKho = useCallback(async () => {
    try {
      const data = await getKhoChiList(search);
      setKhoData(data);
    } catch {
      toast.error("Lỗi tải dữ liệu kho");
    }
  }, [search]);

  const fetchLichSu = useCallback(async () => {
    try {
      const result = await getLichSuKho(undefined, 1, 20);
      setLichSuData(result.data);
    } catch {
      toast.error("Lỗi tải lịch sử");
    }
  }, []);

  useEffect(() => { fetchKho(); }, [fetchKho]);
  useEffect(() => { fetchLichSu(); }, [fetchLichSu]);

  const handleNhapKho = async (input: NhapKhoInput) => {
    try {
      await nhapKho(input);
      toast.success("Nhập kho thành công");
      fetchKho();
      fetchLichSu();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Lỗi nhập kho");
    }
  };

  const handleXuatKho = async (input: XuatKhoInput) => {
    try {
      await xuatKho(input);
      toast.success("Xuất kho thành công");
      fetchKho();
      fetchLichSu();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Lỗi xuất kho");
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Kho chỉ</h1>

      <Tabs defaultValue="tonkho">
        <TabsList>
          <TabsTrigger value="tonkho">Tồn kho</TabsTrigger>
          <TabsTrigger value="lichsu">Lịch sử</TabsTrigger>
        </TabsList>

        <TabsContent value="tonkho" className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Tìm theo màu, loại chỉ..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <KhoChiTable data={khoData} onNhapKho={(item) => setNhapItem(item)} onXuatKho={(item) => setXuatItem(item)} />
        </TabsContent>

        <TabsContent value="lichsu">
          <LichSuKhoTable data={lichSuData} />
        </TabsContent>
      </Tabs>

      <NhapKhoForm open={!!nhapItem} onClose={() => setNhapItem(null)} onSubmit={handleNhapKho} khoItem={nhapItem || undefined} />
      <XuatKhoForm open={!!xuatItem} onClose={() => setXuatItem(null)} onSubmit={handleXuatKho} khoItem={xuatItem || undefined} />
    </div>
  );
}

