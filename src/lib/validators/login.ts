import { z } from "zod";

export const loginSchema = z.object({
  employee_id: z.string().min(1, "Vui lòng nhập mã nhân viên"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

export type LoginInput = z.infer<typeof loginSchema>;

