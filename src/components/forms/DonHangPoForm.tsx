"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { donHangPoSchema, type DonHangPoInput } from "@/lib/validators";
import type { KhachHang, DonHangPo } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface DonHangPoFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: DonHangPoInput) => Promise<void>;
  defaultValues?: Partial<DonHangPo>;
  mode?: "create" | "edit";
}

export function DonHangPoForm({ open, onClose, onSubmit, defaultValues, mode = "create" }: DonHangPoFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [khachHangs, setKhachHangs] = useState<KhachHang[]>([]);

  const form = useForm<DonHangPoInput>({
    resolver: zodResolver(donHangPoSchema),
    defaultValues: {
      po_so: defaultValues?.po_so || "",
      khach_hang_id: defaultValues?.khach_hang_id || undefined,
      ma_hang: defaultValues?.ma_hang || "",
      so_luong: defaultValues?.so_luong || undefined,
      don_vi: defaultValues?.don_vi || "pcs",
      ngay_giao_du_kien: defaultValues?.ngay_giao_du_kien || "",
      ghi_chu: defaultValues?.ghi_chu || "",
    },
  });

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const { data } = await supabase.from("khach_hang").select("*").eq("trang_thai", "active").order("ten_khach_hang");
      setKhachHangs(data || []);
    }
    if (open) fetchData();
  }, [open]);

  async function handleSubmit(data: DonHangPoInput) {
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
          <DialogTitle>{mode === "create" ? "Tạo đơn hàng PO" : "Sửa đơn hàng PO"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField control={form.control} name="po_so" render={({ field }) => (
              <FormItem>
                <FormLabel>Số PO</FormLabel>
                <FormControl><Input placeholder="VD: PO-2024-001" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="khach_hang_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Khách hàng</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString()}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn khách hàng" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {khachHangs.map((kh) => (
                      <SelectItem key={kh.id} value={kh.id.toString()}>{kh.ten_khach_hang}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="ma_hang" render={({ field }) => (
              <FormItem>
                <FormLabel>Mã hàng / Style</FormLabel>
                <FormControl><Input {...field} /></FormControl>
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
              <FormField control={form.control} name="ngay_giao_du_kien" render={({ field }) => (
                <FormItem>
                  <FormLabel>Ngày giao dự kiến</FormLabel>
                  <FormControl><Input type="date" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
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

