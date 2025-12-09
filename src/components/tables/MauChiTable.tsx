"use client";

import type { MauChi } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

interface MauChiTableProps {
  data: MauChi[];
  onEdit?: (item: MauChi) => void;
  onDelete?: (item: MauChi) => void;
}

export function MauChiTable({ data, onEdit, onDelete }: MauChiTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Mã màu</TableHead>
          <TableHead>Tên màu</TableHead>
          <TableHead>Màu sắc</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead className="w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.ma_mau_chi}</TableCell>
            <TableCell>{item.ten_mau_chi}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.hex_color && (
                  <span className="h-6 w-6 rounded border" style={{ backgroundColor: item.hex_color }} />
                )}
                <span className="text-muted-foreground">{item.hex_color || "-"}</span>
              </div>
            </TableCell>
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

