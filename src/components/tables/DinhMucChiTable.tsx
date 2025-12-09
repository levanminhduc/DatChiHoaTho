"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import type { DinhMucChiWithRelations } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

interface DinhMucChiTableProps {
  data: DinhMucChiWithRelations[];
  onEdit?: (item: DinhMucChiWithRelations) => void;
  onDelete?: (item: DinhMucChiWithRelations) => void;
}

export function DinhMucChiTable({ data, onEdit, onDelete }: DinhMucChiTableProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{item.ma_hang}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">PO:</span>
                <span>{item.don_hang_po?.po_so || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Màu chỉ:</span>
                <span className="flex items-center gap-2">
                  {item.mau_chi?.hex_color && (
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.mau_chi.hex_color }} />
                  )}
                  {item.mau_chi?.ten_mau_chi || "-"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Định mức:</span>
                <span className="font-semibold">{item.dinh_muc_tren_1_san_pham} {item.don_vi}/sản phẩm</span>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit?.(item)}>
                  <Edit className="mr-2 h-4 w-4" /> Sửa
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-destructive" onClick={() => onDelete?.(item)}>
                  <Trash2 className="mr-2 h-4 w-4" /> Xóa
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
          <TableHead>Mã hàng</TableHead>
          <TableHead>PO</TableHead>
          <TableHead>Loại chỉ</TableHead>
          <TableHead>Màu chỉ</TableHead>
          <TableHead className="text-right">Định mức</TableHead>
          <TableHead>Đơn vị</TableHead>
          <TableHead className="w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.ma_hang}</TableCell>
            <TableCell>{item.don_hang_po?.po_so || "-"}</TableCell>
            <TableCell>{item.loai_chi?.ten_loai_chi || "-"}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.mau_chi?.hex_color && (
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.mau_chi.hex_color }} />
                )}
                {item.mau_chi?.ten_mau_chi || "-"}
              </div>
            </TableCell>
            <TableCell className="text-right font-semibold">{item.dinh_muc_tren_1_san_pham}</TableCell>
            <TableCell>{item.don_vi}</TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit?.(item)}><Edit className="mr-2 h-4 w-4" /> Sửa</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDelete?.(item)} className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Xóa</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

