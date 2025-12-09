"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import type { KhoChiWithRelations } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";

interface KhoChiTableProps {
  data: KhoChiWithRelations[];
  onNhapKho?: (item: KhoChiWithRelations) => void;
  onXuatKho?: (item: KhoChiWithRelations) => void;
}

export function KhoChiTable({ data, onNhapKho, onXuatKho }: KhoChiTableProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{item.mau_chi?.ten_mau_chi || "-"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Loại chỉ:</span>
                <span>{item.mau_chi?.loai_chi?.ten_loai_chi || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Màu:</span>
                <span className="flex items-center gap-2">
                  {item.mau_chi?.hex_color && (
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.mau_chi.hex_color }} />
                  )}
                  {item.mau_chi?.ten_mau_chi || "-"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tồn kho:</span>
                <span className="font-semibold">{item.so_luong_ton} {item.don_vi}</span>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onNhapKho?.(item)}>
                  <ArrowDownToLine className="mr-2 h-4 w-4" /> Nhập
                </Button>
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onXuatKho?.(item)}>
                  <ArrowUpFromLine className="mr-2 h-4 w-4" /> Xuất
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Loại chỉ</TableHead>
          <TableHead>Màu chỉ</TableHead>
          <TableHead>NCC</TableHead>
          <TableHead className="text-right">Tồn kho</TableHead>
          <TableHead>Đơn vị</TableHead>
          <TableHead className="w-24"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.mau_chi?.loai_chi?.ten_loai_chi || "-"}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.mau_chi?.hex_color && (
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.mau_chi.hex_color }} />
                )}
                {item.mau_chi?.ten_mau_chi || "-"}
              </div>
            </TableCell>
            <TableCell>{item.nha_cung_cap_chi?.ten_ncc || "-"}</TableCell>
            <TableCell className="text-right font-semibold">{item.so_luong_ton}</TableCell>
            <TableCell>{item.don_vi}</TableCell>
            <TableCell>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" onClick={() => onNhapKho?.(item)} title="Nhập kho">
                  <ArrowDownToLine className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onXuatKho?.(item)} title="Xuất kho">
                  <ArrowUpFromLine className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

