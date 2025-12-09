"use client";

import type { LoaiChi } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

interface LoaiChiTableProps {
  data: LoaiChi[];
  onEdit?: (item: LoaiChi) => void;
  onDelete?: (item: LoaiChi) => void;
}

export function LoaiChiTable({ data, onEdit, onDelete }: LoaiChiTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Mã loại</TableHead>
          <TableHead>Tên loại chỉ</TableHead>
          <TableHead>Mô tả</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead className="w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.ma_loai_chi}</TableCell>
            <TableCell>{item.ten_loai_chi}</TableCell>
            <TableCell className="max-w-48 truncate">{item.mo_ta || "-"}</TableCell>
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

