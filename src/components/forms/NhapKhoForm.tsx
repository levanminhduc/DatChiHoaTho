"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { nhapKhoSchema, type NhapKhoInput } from "@/lib/validators";
import type { KhoChiWithRelations, MauChi, NhaCungCapChi } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface NhapKhoFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NhapKhoInput) => Promise<void>;
  khoItem?: KhoChiWithRelations;
}

export function NhapKhoForm({ open, onClose, onSubmit, khoItem }: NhapKhoFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [mauChis, setMauChis] = useState<MauChi[]>([]);
  const [nhaCungCaps, setNhaCungCaps] = useState<NhaCungCapChi[]>([]);

  const form = useForm<NhapKhoInput>({
    resolver: zodResolver(nhapKhoSchema),
    defaultValues: {
      mau_chi_id: khoItem?.mau_chi_id || undefined,
      nha_cung_cap_id: khoItem?.nha_cung_cap_id || undefined,
      so_luong: undefined,
      don_vi: khoItem?.don_vi || "cone",
      ghi_chu: "",
    },
  });

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const [mauRes, nccRes] = await Promise.all([
        supabase.from("mau_chi").select("*").eq("is_active", true).order("ten_mau_chi"),
        supabase.from("nha_cung_cap_chi").select("*").eq("trang_thai", "active").order("ten_ncc"),
      ]);
      setMauChis(mauRes.data || []);
      setNhaCungCaps(nccRes.data || []);
    }
    if (open) fetchData();
  }, [open]);

  async function handleSubmit(data: NhapKhoInput) {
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
          <DialogTitle>Nhập kho chỉ</DialogTitle>
        </DialogHeader>
        {khoItem && (
          <div className="rounded-lg bg-muted p-3 text-sm">
            <div className="flex items-center gap-2">
              {khoItem.mau_chi?.hex_color && (
                <span className="h-4 w-4 rounded-full" style={{ backgroundColor: khoItem.mau_chi.hex_color }} />
              )}
              <span className="font-medium">{khoItem.mau_chi?.ten_mau_chi}</span>
              <span className="text-muted-foreground">- {khoItem.mau_chi?.loai_chi?.ten_loai_chi}</span>
            </div>
            <div className="mt-1 text-muted-foreground">Tồn hiện tại: {khoItem.so_luong_ton} {khoItem.don_vi}</div>
          </div>
        )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            {!khoItem && (
              <>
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
              </>
            )}
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="so_luong" render={({ field }) => (
                <FormItem>
                  <FormLabel>Số lượng nhập</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Nhập số lượng" {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                  </FormControl>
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
            <FormField control={form.control} name="ghi_chu" render={({ field }) => (
              <FormItem>
                <FormLabel>Ghi chú</FormLabel>
                <FormControl><Textarea placeholder="Ghi chú (tùy chọn)" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Nhập kho
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

