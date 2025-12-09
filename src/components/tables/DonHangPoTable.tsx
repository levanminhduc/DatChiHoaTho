"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import type { DonHangPoWithRelations } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Edit } from "lucide-react";
import { format } from "date-fns";

const statusColors: Record<string, string> = {
  draft: "bg-gray-500", confirmed: "bg-blue-500", in_production: "bg-yellow-500",
  completed: "bg-green-500", cancelled: "bg-red-500",
};

const statusLabels: Record<string, string> = {
  draft: "Nháp", confirmed: "Đã xác nhận", in_production: "Đang sản xuất",
  completed: "Hoàn thành", cancelled: "Đã hủy",
};

interface DonHangPoTableProps {
  data: DonHangPoWithRelations[];
  onView?: (item: DonHangPoWithRelations) => void;
  onEdit?: (item: DonHangPoWithRelations) => void;
}

export function DonHangPoTable({ data, onView, onEdit }: DonHangPoTableProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">{item.po_so}</CardTitle>
                <Badge className={statusColors[item.trang_thai]}>{statusLabels[item.trang_thai]}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Khách hàng:</span><span>{item.khach_hang?.ten_khach_hang || "-"}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Mã hàng:</span><span>{item.ma_hang}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Số lượng:</span><span>{item.so_luong.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Ngày giao:</span><span>{item.ngay_giao_du_kien ? format(new Date(item.ngay_giao_du_kien), "dd/MM/yyyy") : "-"}</span></div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onView?.(item)}><Eye className="mr-2 h-4 w-4" /> Xem</Button>
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit?.(item)}><Edit className="mr-2 h-4 w-4" /> Sửa</Button>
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
          <TableHead>Số PO</TableHead>
          <TableHead>Khách hàng</TableHead>
          <TableHead>Mã hàng</TableHead>
          <TableHead className="text-right">Số lượng</TableHead>
          <TableHead>Ngày giao</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead className="w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.po_so}</TableCell>
            <TableCell>{item.khach_hang?.ten_khach_hang || "-"}</TableCell>
            <TableCell>{item.ma_hang}</TableCell>
            <TableCell className="text-right">{item.so_luong.toLocaleString()}</TableCell>
            <TableCell>{item.ngay_giao_du_kien ? format(new Date(item.ngay_giao_du_kien), "dd/MM/yyyy") : "-"}</TableCell>
            <TableCell><Badge className={statusColors[item.trang_thai]}>{statusLabels[item.trang_thai]}</Badge></TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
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

