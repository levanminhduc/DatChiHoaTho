"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mauChiSchema, type MauChiInput } from "@/lib/validators";
import type { MauChi, LoaiChi } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

interface MauChiFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: MauChiInput) => Promise<void>;
  defaultValues?: Partial<MauChi>;
  mode?: "create" | "edit";
  loaiChis: LoaiChi[];
}

export function MauChiForm({ open, onClose, onSubmit, defaultValues, mode = "create", loaiChis }: MauChiFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<MauChiInput>({
    resolver: zodResolver(mauChiSchema),
    defaultValues: {
      loai_chi_id: defaultValues?.loai_chi_id || undefined,
      ma_mau_chi: defaultValues?.ma_mau_chi || "",
      ten_mau_chi: defaultValues?.ten_mau_chi || "",
      hex_color: defaultValues?.hex_color || "#000000",
      is_active: defaultValues?.is_active ?? true,
    },
  });

  useEffect(() => {
    if (open && defaultValues) {
      form.reset({
        loai_chi_id: defaultValues.loai_chi_id || undefined,
        ma_mau_chi: defaultValues.ma_mau_chi || "",
        ten_mau_chi: defaultValues.ten_mau_chi || "",
        hex_color: defaultValues.hex_color || "#000000",
        is_active: defaultValues.is_active ?? true,
      });
    }
  }, [open, defaultValues, form]);

  async function handleSubmit(data: MauChiInput) {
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
          <DialogTitle>{mode === "create" ? "Thêm màu chỉ" : "Sửa màu chỉ"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField control={form.control} name="loai_chi_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Loại chỉ</FormLabel>
                <Select value={field.value?.toString() || ""} onValueChange={(v) => field.onChange(Number(v))}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Chọn loại chỉ" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {loaiChis.map((loai) => (
                      <SelectItem key={loai.id} value={loai.id.toString()}>{loai.ten_loai_chi}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="ma_mau_chi" render={({ field }) => (
              <FormItem>
                <FormLabel>Mã màu chỉ</FormLabel>
                <FormControl><Input placeholder="VD: MC001" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="ten_mau_chi" render={({ field }) => (
              <FormItem>
                <FormLabel>Tên màu chỉ</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="hex_color" render={({ field }) => (
              <FormItem>
                <FormLabel>Màu sắc</FormLabel>
                <div className="flex gap-2">
                  <FormControl><Input type="color" className="h-10 w-16 p-1" {...field} /></FormControl>
                  <Input value={field.value || ""} onChange={field.onChange} placeholder="#000000" className="flex-1" />
                </div>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="is_active" render={({ field }) => (
              <FormItem className="flex items-center justify-between rounded-lg border p-3">
                <FormLabel className="cursor-pointer">Đang hoạt động</FormLabel>
                <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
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

