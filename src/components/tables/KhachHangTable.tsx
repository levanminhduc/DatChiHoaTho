"use client";

import type { KhachHang } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

interface KhachHangTableProps {
  data: KhachHang[];
  onEdit?: (item: KhachHang) => void;
  onDelete?: (item: KhachHang) => void;
}

export function KhachHangTable({ data, onEdit, onDelete }: KhachHangTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Mã KH</TableHead>
          <TableHead>Tên khách hàng</TableHead>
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
            <TableCell className="font-medium">{item.ma_khach_hang}</TableCell>
            <TableCell>{item.ten_khach_hang}</TableCell>
            <TableCell>{item.nguoi_lien_he || "-"}</TableCell>
            <TableCell>{item.so_dien_thoai || "-"}</TableCell>
            <TableCell>{item.email || "-"}</TableCell>
            <TableCell>
              <Badge variant={item.is_active ? "default" : "secondary"}>
                {item.is_active ? "Hoạt động" : "Ngừng"}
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

