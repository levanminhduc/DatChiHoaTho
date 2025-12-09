"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { datThungSchema, type DatThungInput } from "@/lib/validators";
import type { NhaCungCapThung, LoaiThung, DatThung } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface DatThungFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: DatThungInput) => Promise<void>;
  defaultValues?: Partial<DatThung>;
  mode?: "create" | "edit";
}

export function DatThungForm({ open, onClose, onSubmit, defaultValues, mode = "create" }: DatThungFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [nhaCungCaps, setNhaCungCaps] = useState<NhaCungCapThung[]>([]);
  const [loaiThungs, setLoaiThungs] = useState<LoaiThung[]>([]);

  const form = useForm<DatThungInput>({
    resolver: zodResolver(datThungSchema),
    defaultValues: {
      nha_cung_cap_id: defaultValues?.nha_cung_cap_id || undefined,
      loai_thung_id: defaultValues?.loai_thung_id || undefined,
      kich_thuoc: defaultValues?.kich_thuoc || "",
      so_luong: defaultValues?.so_luong || undefined,
      don_vi: defaultValues?.don_vi || "thùng",
      ngay_can_hang: defaultValues?.ngay_can_hang || "",
      ghi_chu: defaultValues?.ghi_chu || "",
    },
  });

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const [nccRes, loaiRes] = await Promise.all([
        supabase.from("nha_cung_cap_thung").select("*").eq("trang_thai", "active").order("ten_ncc"),
        supabase.from("loai_thung").select("*").eq("is_active", true).order("ten_loai_thung"),
      ]);
      setNhaCungCaps(nccRes.data || []);
      setLoaiThungs(loaiRes.data || []);
    }
    if (open) fetchData();
  }, [open]);

  async function handleSubmit(data: DatThungInput) {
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
          <DialogTitle>{mode === "create" ? "Tạo đơn đặt thùng" : "Sửa đơn đặt thùng"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField control={form.control} name="nha_cung_cap_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Nhà cung cấp</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString()}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn NCC" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {nhaCungCaps.map((ncc) => (
                      <SelectItem key={ncc.id} value={ncc.id.toString()}>{ncc.ten_ncc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="loai_thung_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Loại thùng</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString()}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn loại thùng" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {loaiThungs.map((lt) => (
                      <SelectItem key={lt.id} value={lt.id.toString()}>{lt.ten_loai_thung}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="kich_thuoc" render={({ field }) => (
              <FormItem>
                <FormLabel>Kích thước</FormLabel>
                <FormControl><Input placeholder="VD: 40x30x20" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="so_luong" render={({ field }) => (
                <FormItem>
                  <FormLabel>Số lượng</FormLabel>
                  <FormControl><Input type="number" {...field} onChange={(e) => field.onChange(Number(e.target.value))} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="don_vi" render={({ field }) => (
                <FormItem>
                  <FormLabel>Đơn vị</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="ngay_can_hang" render={({ field }) => (
              <FormItem>
                <FormLabel>Ngày cần hàng</FormLabel>
                <FormControl><Input type="date" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="ghi_chu" render={({ field }) => (
              <FormItem>
                <FormLabel>Ghi chú</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {mode === "create" ? "Tạo" : "Lưu"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

