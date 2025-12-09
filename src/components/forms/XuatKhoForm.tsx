"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { xuatKhoSchema, type XuatKhoInput } from "@/lib/validators";
import type { KhoChiWithRelations, Employee } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface XuatKhoFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: XuatKhoInput) => Promise<void>;
  khoItem?: KhoChiWithRelations;
}

export function XuatKhoForm({ open, onClose, onSubmit, khoItem }: XuatKhoFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);

  const form = useForm<XuatKhoInput>({
    resolver: zodResolver(xuatKhoSchema),
    defaultValues: {
      kho_chi_id: khoItem?.id,
      so_luong: undefined,
      bo_phan_nhan: "",
      nguoi_nhan_id: undefined,
      ghi_chu: "",
    },
  });

  useEffect(() => {
    async function fetchEmployees() {
      const supabase = createClient();
      const { data } = await supabase.from("employees").select("*").eq("is_active", true).order("full_name");
      setEmployees(data || []);
    }
    if (open) fetchEmployees();
  }, [open]);

  async function handleSubmit(data: XuatKhoInput) {
    setIsLoading(true);
    try {
      await onSubmit({ ...data, kho_chi_id: khoItem?.id || 0 });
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
          <DialogTitle>Xuất kho chỉ</DialogTitle>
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
            <FormField control={form.control} name="so_luong" render={({ field }) => (
              <FormItem>
                <FormLabel>Số lượng xuất</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Nhập số lượng" max={khoItem?.so_luong_ton} {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="bo_phan_nhan" render={({ field }) => (
              <FormItem>
                <FormLabel>Bộ phận nhận</FormLabel>
                <FormControl><Input placeholder="VD: Chuyền 1, Bộ phận may..." {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="nguoi_nhan_id" render={({ field }) => (
              <FormItem>
                <FormLabel>Người nhận</FormLabel>
                <Select onValueChange={field.onChange} value={field.value || ""}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Chọn người nhận" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {employees.map((emp) => (
                      <SelectItem key={emp.employee_id} value={emp.employee_id}>{emp.full_name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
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
                Xuất kho
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

