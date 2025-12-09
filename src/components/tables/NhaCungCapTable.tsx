"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import type { NhaCungCapChi } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

interface NhaCungCapTableProps {
  data: NhaCungCapChi[];
  onEdit?: (item: NhaCungCapChi) => void;
  onDelete?: (item: NhaCungCapChi) => void;
}

export function NhaCungCapTable({ data, onEdit, onDelete }: NhaCungCapTableProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">{item.ten_ncc}</CardTitle>
                <Badge variant={item.trang_thai === "active" ? "default" : "secondary"}>
                  {item.trang_thai === "active" ? "Hoạt động" : "Ngừng"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Mã NCC:</span><span>{item.ma_ncc}</span></div>
              {item.nguoi_lien_he && <div className="flex justify-between"><span className="text-muted-foreground">Liên hệ:</span><span>{item.nguoi_lien_he}</span></div>}
              {item.so_dien_thoai && <div className="flex justify-between"><span className="text-muted-foreground">SĐT:</span><span>{item.so_dien_thoai}</span></div>}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit?.(item)}><Edit className="mr-2 h-4 w-4" /> Sửa</Button>
                <Button variant="outline" size="sm" className="flex-1 text-destructive" onClick={() => onDelete?.(item)}><Trash2 className="mr-2 h-4 w-4" /> Xóa</Button>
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
          <TableHead>Mã NCC</TableHead>
          <TableHead>Tên NCC</TableHead>
          <TableHead>Người liên hệ</TableHead>
          <TableHead>SĐT</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead className="w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.ma_ncc}</TableCell>
            <TableCell>{item.ten_ncc}</TableCell>
            <TableCell>{item.nguoi_lien_he || "-"}</TableCell>
            <TableCell>{item.so_dien_thoai || "-"}</TableCell>
            <TableCell>{item.email || "-"}</TableCell>
            <TableCell>
              <Badge variant={item.trang_thai === "active" ? "default" : "secondary"}>
                {item.trang_thai === "active" ? "Hoạt động" : "Ngừng"}
              </Badge>
            </TableCell>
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

