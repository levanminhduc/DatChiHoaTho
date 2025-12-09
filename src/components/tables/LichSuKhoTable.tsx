"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import type { LichSuKhoWithRelations } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";

interface LichSuKhoTableProps {
  data: LichSuKhoWithRelations[];
}

export function LichSuKhoTable({ data }: LichSuKhoTableProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  {item.loai_giao_dich === "nhap" ? (
                    <ArrowDownToLine className="h-4 w-4 text-green-600" />
                  ) : (
                    <ArrowUpFromLine className="h-4 w-4 text-red-600" />
                  )}
                  {item.loai_giao_dich === "nhap" ? "Nhập kho" : "Xuất kho"}
                </CardTitle>
                <Badge variant={item.loai_giao_dich === "nhap" ? "default" : "destructive"}>
                  {item.loai_giao_dich === "nhap" ? "+" : "-"}{item.so_luong}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Thời gian:</span>
                <span>{format(new Date(item.created_at), "dd/MM/yyyy HH:mm")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Màu chỉ:</span>
                <span className="flex items-center gap-2">
                  {item.kho_chi?.mau_chi?.hex_color && (
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.kho_chi.mau_chi.hex_color }} />
                  )}
                  {item.kho_chi?.mau_chi?.ten_mau_chi || "-"}
                </span>
              </div>
              {item.bo_phan_nhan && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bộ phận:</span>
                  <span>{item.bo_phan_nhan}</span>
                </div>
              )}
              {item.ghi_chu && (
                <div className="text-muted-foreground">{item.ghi_chu}</div>
              )}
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
          <TableHead>Thời gian</TableHead>
          <TableHead>Loại</TableHead>
          <TableHead>Màu chỉ</TableHead>
          <TableHead className="text-right">Số lượng</TableHead>
          <TableHead>Bộ phận nhận</TableHead>
          <TableHead>Người thực hiện</TableHead>
          <TableHead>Ghi chú</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{format(new Date(item.created_at), "dd/MM/yyyy HH:mm")}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.loai_giao_dich === "nhap" ? (
                  <ArrowDownToLine className="h-4 w-4 text-green-600" />
                ) : (
                  <ArrowUpFromLine className="h-4 w-4 text-red-600" />
                )}
                {item.loai_giao_dich === "nhap" ? "Nhập" : "Xuất"}
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.kho_chi?.mau_chi?.hex_color && (
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.kho_chi.mau_chi.hex_color }} />
                )}
                {item.kho_chi?.mau_chi?.ten_mau_chi || "-"}
              </div>
            </TableCell>
            <TableCell className="text-right">
              <Badge variant={item.loai_giao_dich === "nhap" ? "default" : "destructive"}>
                {item.loai_giao_dich === "nhap" ? "+" : "-"}{item.so_luong}
              </Badge>
            </TableCell>
            <TableCell>{item.bo_phan_nhan || "-"}</TableCell>
            <TableCell>{item.nguoi_thuc_hien_id || "-"}</TableCell>
            <TableCell className="max-w-32 truncate">{item.ghi_chu || "-"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

