"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loaiChiSchema, type LoaiChiInput } from "@/lib/validators";
import type { LoaiChi } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

interface LoaiChiFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: LoaiChiInput) => Promise<void>;
  defaultValues?: Partial<LoaiChi>;
  mode?: "create" | "edit";
}

export function LoaiChiForm({ open, onClose, onSubmit, defaultValues, mode = "create" }: LoaiChiFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoaiChiInput>({
    resolver: zodResolver(loaiChiSchema),
    defaultValues: {
      ma_loai_chi: defaultValues?.ma_loai_chi || "",
      ten_loai_chi: defaultValues?.ten_loai_chi || "",
      mo_ta: defaultValues?.mo_ta || "",
      is_active: defaultValues?.is_active ?? true,
    },
  });

  async function handleSubmit(data: LoaiChiInput) {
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
          <DialogTitle>{mode === "create" ? "Thêm loại chỉ" : "Sửa loại chỉ"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField control={form.control} name="ma_loai_chi" render={({ field }) => (
              <FormItem>
                <FormLabel>Mã loại chỉ</FormLabel>
                <FormControl><Input placeholder="VD: LC001" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="ten_loai_chi" render={({ field }) => (
              <FormItem>
                <FormLabel>Tên loại chỉ</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="mo_ta" render={({ field }) => (
              <FormItem>
                <FormLabel>Mô tả</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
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

