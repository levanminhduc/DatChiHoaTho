"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import type { DatChiWithRelations } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Edit } from "lucide-react";
import { format } from "date-fns";

const statusColors: Record<string, string> = {
  draft: "bg-gray-500",
  pending: "bg-yellow-500",
  approved: "bg-blue-500",
  ordered: "bg-purple-500",
  received: "bg-green-500",
  cancelled: "bg-red-500",
};

const statusLabels: Record<string, string> = {
  draft: "Nháp",
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
  ordered: "Đã đặt",
  received: "Đã nhận",
  cancelled: "Đã hủy",
};

interface DatChiTableProps {
  data: DatChiWithRelations[];
  onView?: (item: DatChiWithRelations) => void;
  onEdit?: (item: DatChiWithRelations) => void;
}

export function DatChiTable({ data, onView, onEdit }: DatChiTableProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">{item.ma_don_dat_chi}</CardTitle>
                <Badge className={statusColors[item.trang_thai]}>{statusLabels[item.trang_thai]}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ngày đặt:</span>
                <span>{format(new Date(item.ngay_dat), "dd/MM/yyyy")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">NCC:</span>
                <span>{item.nha_cung_cap_chi?.ten_ncc || "-"}</span>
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
                <span className="text-muted-foreground">Số lượng:</span>
                <span>{item.so_luong} {item.don_vi}</span>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onView?.(item)}>
                  <Eye className="mr-2 h-4 w-4" /> Xem
                </Button>
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit?.(item)}>
                  <Edit className="mr-2 h-4 w-4" /> Sửa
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
          <TableHead>Mã đơn</TableHead>
          <TableHead>Ngày đặt</TableHead>
          <TableHead>NCC</TableHead>
          <TableHead>Loại chỉ</TableHead>
          <TableHead>Màu chỉ</TableHead>
          <TableHead className="text-right">Số lượng</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead className="w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.ma_don_dat_chi}</TableCell>
            <TableCell>{format(new Date(item.ngay_dat), "dd/MM/yyyy")}</TableCell>
            <TableCell>{item.nha_cung_cap_chi?.ten_ncc || "-"}</TableCell>
            <TableCell>{item.loai_chi?.ten_loai_chi || "-"}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.mau_chi?.hex_color && (
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.mau_chi.hex_color }} />
                )}
                {item.mau_chi?.ten_mau_chi || "-"}
              </div>
            </TableCell>
            <TableCell className="text-right">{item.so_luong} {item.don_vi}</TableCell>
            <TableCell>
              <Badge className={statusColors[item.trang_thai]}>{statusLabels[item.trang_thai]}</Badge>
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onView?.(item)}><Eye className="mr-2 h-4 w-4" /> Xem</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit?.(item)}><Edit className="mr-2 h-4 w-4" /> Sửa</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

