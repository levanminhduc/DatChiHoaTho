"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { datChiSchema, type DatChiInput } from "@/lib/validators";
import type { NhaCungCapChi, LoaiChi, MauChi, DatChi } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface DatChiFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: DatChiInput) => Promise<void>;
  defaultValues?: Partial<DatChi>;
  mode?: "create" | "edit";
}

export function DatChiForm({ open, onClose, onSubmit, defaultValues, mode = "create" }: DatChiFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [nhaCungCaps, setNhaCungCaps] = useState<NhaCungCapChi[]>([]);
  const [loaiChis, setLoaiChis] = useState<LoaiChi[]>([]);
  const [mauChis, setMauChis] = useState<MauChi[]>([]);

  const form = useForm<DatChiInput>({
    resolver: zodResolver(datChiSchema),
    defaultValues: {
      nha_cung_cap_id: defaultValues?.nha_cung_cap_id ?? undefined,
      loai_chi_id: defaultValues?.loai_chi_id ?? undefined,
      mau_chi_id: defaultValues?.mau_chi_id ?? undefined,
      so_luong: defaultValues?.so_luong ?? undefined,
      don_vi: defaultValues?.don_vi || "cone",
      ngay_can_hang: defaultValues?.ngay_can_hang || "",
      ghi_chu: defaultValues?.ghi_chu ?? "",
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({
        nha_cung_cap_id: defaultValues?.nha_cung_cap_id ?? undefined,
        loai_chi_id: defaultValues?.loai_chi_id ?? undefined,
        mau_chi_id: defaultValues?.mau_chi_id ?? undefined,
        so_luong: defaultValues?.so_luong ?? undefined,
        don_vi: defaultValues?.don_vi || "cone",
        ngay_can_hang: defaultValues?.ngay_can_hang || "",
        ghi_chu: defaultValues?.ghi_chu ?? "",
      });
    }
  }, [open, defaultValues, form]);

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const [nccRes, loaiRes, mauRes] = await Promise.all([
        supabase.from("nha_cung_cap_chi").select("*").eq("trang_thai", "active").order("ten_ncc"),
        supabase.from("loai_chi").select("*").eq("is_active", true).order("ten_loai_chi"),
        supabase.from("mau_chi").select("*").eq("is_active", true).order("ten_mau_chi"),
      ]);
      setNhaCungCaps(nccRes.data || []);
      setLoaiChis(loaiRes.data || []);
      setMauChis(mauRes.data || []);
    }
    if (open) fetchData();
  }, [open]);

  async function handleSubmit(data: DatChiInput) {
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
          <DialogTitle>{mode === "create" ? "Tạo đơn đặt chỉ" : "Sửa đơn đặt chỉ"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField control={form.control} name="nha_cung_cap_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Nhà cung cấp</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString() || ""}>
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
            <FormField control={form.control} name="loai_chi_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Loại chỉ</FormLabel>
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString() || ""}>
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
                <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString() || ""}>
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
              <FormField control={form.control} name="so_luong" render={({ field }) => (
                <FormItem>
                  <FormLabel>Số lượng</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      value={field.value ?? ""}
                      onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="don_vi" render={({ field }) => (
                <FormItem>
                  <FormLabel>Đơn vị</FormLabel>
                  <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="ngay_can_hang" render={({ field }) => (
              <FormItem>
                <FormLabel>Ngày cần hàng</FormLabel>
                <FormControl><Input type="date" {...field} value={field.value ?? ""} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="ghi_chu" render={({ field }) => (
              <FormItem>
                <FormLabel>Ghi chú</FormLabel>
                <FormControl><Textarea {...field} value={field.value ?? ""} /></FormControl>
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

