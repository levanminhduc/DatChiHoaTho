"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { nhaCungCapChiSchema, type NhaCungCapChiInput } from "@/lib/validators";
import type { NhaCungCapChi } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

interface NhaCungCapFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NhaCungCapChiInput) => Promise<void>;
  defaultValues?: Partial<NhaCungCapChi>;
  mode?: "create" | "edit";
}

export function NhaCungCapForm({ open, onClose, onSubmit, defaultValues, mode = "create" }: NhaCungCapFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<NhaCungCapChiInput>({
    resolver: zodResolver(nhaCungCapChiSchema),
    defaultValues: {
      ma_ncc: defaultValues?.ma_ncc || "",
      ten_ncc: defaultValues?.ten_ncc || "",
      nguoi_lien_he: defaultValues?.nguoi_lien_he || "",
      so_dien_thoai: defaultValues?.so_dien_thoai || "",
      email: defaultValues?.email || "",
      dia_chi: defaultValues?.dia_chi || "",
      trang_thai: (defaultValues?.trang_thai as "active" | "inactive") || "active",
    },
  });

  async function handleSubmit(data: NhaCungCapChiInput) {
    setIsLoading(true);
    try {
      await onSubmit(data);
      form.reset();
      onClose();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Thêm nhà cung cấp" : "Sửa nhà cung cấp"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="ma_ncc" render={({ field }) => (
                <FormItem>
                  <FormLabel>Mã NCC</FormLabel>
                  <FormControl><Input placeholder="VD: NCC001" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="trang_thai" render={({ field }) => (
                <FormItem>
                  <FormLabel>Trạng thái</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="active">Hoạt động</SelectItem>
                      <SelectItem value="inactive">Ngừng</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="ten_ncc" render={({ field }) => (
              <FormItem>
                <FormLabel>Tên nhà cung cấp</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="nguoi_lien_he" render={({ field }) => (
              <FormItem>
                <FormLabel>Người liên hệ</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="so_dien_thoai" render={({ field }) => (
                <FormItem>
                  <FormLabel>Số điện thoại</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input type="email" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="dia_chi" render={({ field }) => (
              <FormItem>
                <FormLabel>Địa chỉ</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {mode === "create" ? "Thêm" : "Lưu"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

