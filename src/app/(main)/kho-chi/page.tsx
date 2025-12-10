"use client";

import { useState, useCallback, useEffect } from "react";
import { KhoChiTable } from "@/components/tables/KhoChiTable";
import { LichSuKhoTable } from "@/components/tables/LichSuKhoTable";
import { NhapKhoForm } from "@/components/forms/NhapKhoForm";
import { XuatKhoForm } from "@/components/forms/XuatKhoForm";
import { getKhoChiList, getLichSuKho, nhapKho, xuatKho } from "./actions";
import type { KhoChiWithRelations, LichSuKhoWithRelations } from "@/types";
import type { NhapKhoInput, XuatKhoInput } from "@/lib/validators";
import { usePolling } from "@/hooks/use-polling";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { toast } from "sonner";

const POLLING_INTERVAL = 30 * 1000; // pool mỗi 30 giây

export default function KhoChiPage() {
  const [khoData, setKhoData] = useState<KhoChiWithRelations[]>([]);
  const [lichSuData, setLichSuData] = useState<LichSuKhoWithRelations[]>([]);
  const [search, setSearch] = useState("");
  const [nhapItem, setNhapItem] = useState<KhoChiWithRelations | null>(null);
  const [xuatItem, setXuatItem] = useState<KhoChiWithRelations | null>(null);

  const isFormOpen = !!nhapItem || !!xuatItem;

  const fetchKho = useCallback(async () => {
    const data = await getKhoChiList(search);
    setKhoData(data);
    return data;
  }, [search]);

  const fetchLichSu = useCallback(async () => {
    const result = await getLichSuKho(undefined, 1, 20);
    setLichSuData(result.data);
    return result;
  }, []);

  const { refetch: refetchKho, pause: pauseKho, resume: resumeKho } = usePolling(fetchKho, {
    interval: POLLING_INTERVAL,
    enabled: !isFormOpen,
  });

  const { refetch: refetchLichSu, pause: pauseLichSu, resume: resumeLichSu } = usePolling(fetchLichSu, {
    interval: POLLING_INTERVAL,
    enabled: !isFormOpen,
  });

  useEffect(() => {
    if (isFormOpen) {
      pauseKho();
      pauseLichSu();
    } else {
      resumeKho();
      resumeLichSu();
    }
  }, [isFormOpen, pauseKho, pauseLichSu, resumeKho, resumeLichSu]);

  const handleNhapKho = async (input: NhapKhoInput) => {
    try {
      await nhapKho(input);
      toast.success("Nhập kho thành công");
      refetchKho();
      refetchLichSu();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Lỗi nhập kho");
    }
  };

  const handleXuatKho = async (input: XuatKhoInput) => {
    try {
      await xuatKho(input);
      toast.success("Xuất kho thành công");
      refetchKho();
      refetchLichSu();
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

