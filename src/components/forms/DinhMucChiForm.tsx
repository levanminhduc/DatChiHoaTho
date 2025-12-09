"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dinhMucChiSchema, type DinhMucChiInput } from "@/lib/validators";
import type { LoaiChi, MauChi, DonHangPo, DinhMucChi } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface DinhMucChiFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: DinhMucChiInput) => Promise<void>;
  defaultValues?: Partial<DinhMucChi>;
  mode?: "create" | "edit";
}

export function DinhMucChiForm({ open, onClose, onSubmit, defaultValues, mode = "create" }: DinhMucChiFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [loaiChis, setLoaiChis] = useState<LoaiChi[]>([]);
  const [mauChis, setMauChis] = useState<MauChi[]>([]);
  const [donHangPos, setDonHangPos] = useState<DonHangPo[]>([]);

  const form = useForm<DinhMucChiInput>({
    resolver: zodResolver(dinhMucChiSchema),
    defaultValues: {
      ma_hang: defaultValues?.ma_hang || "",
      po_id: defaultValues?.po_id || undefined,
      loai_chi_id: defaultValues?.loai_chi_id || undefined,
      mau_chi_id: defaultValues?.mau_chi_id || undefined,
      dinh_muc_tren_1_san_pham: defaultValues?.dinh_muc_tren_1_san_pham || undefined,
      don_vi: defaultValues?.don_vi || "m",
    },
  });

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const [loaiRes, mauRes, poRes] = await Promise.all([
        supabase.from("loai_chi").select("*").eq("is_active", true).order("ten_loai_chi"),
        supabase.from("mau_chi").select("*").eq("is_active", true).order("ten_mau_chi"),
        supabase.from("don_hang_po").select("*").order("created_at", { ascending: false }).limit(100),
      ]);
      setLoaiChis(loaiRes.data || []);
      setMauChis(mauRes.data || []);
      setDonHangPos(poRes.data || []);
    }
    if (open) fetchData();
  }, [open]);

  async function handleSubmit(data: DinhMucChiInput) {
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
          <DialogTitle>{mode === "create" ? "Thêm định mức chỉ" : "Sửa định mức chỉ"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField control={form.control} name="ma_hang" render={({ field }) => (
              <FormItem>
                <FormLabel>Mã hàng / Style</FormLabel>
                <FormControl><Input placeholder="VD: STYLE-001" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="po_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Đơn hàng PO (tùy chọn)</FormLabel>
                <Select onValueChange={(v) => field.onChange(v ? Number(v) : undefined)} value={field.value?.toString() || ""}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn PO" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {donHangPos.map((po) => (
                      <SelectItem key={po.id} value={po.id.toString()}>{po.po_so || po.ma_hang}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="loai_chi_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Loại chỉ</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString()}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn loại chỉ" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {loaiChis.map((lc) => (
                      <SelectItem key={lc.id} value={lc.id.toString()}>{lc.ten_loai_chi}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="mau_chi_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Màu chỉ</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString()}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn màu chỉ" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {mauChis.map((mc) => (
                      <SelectItem key={mc.id} value={mc.id.toString()}>{mc.ten_mau_chi}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="dinh_muc_tren_1_san_pham" render={({ field }) => (
                <FormItem>
                  <FormLabel>Định mức</FormLabel>
                  <FormControl><Input type="number" step="0.01" {...field} onChange={(e) => field.onChange(Number(e.target.value))} /></FormControl>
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

