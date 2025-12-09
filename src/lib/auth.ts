import bcrypt from "bcryptjs";
import { createClient } from "@/lib/supabase/server";
import { createSession, setSessionCookie, deleteSessionCookie, getSession } from "./session";
import type { SessionUser, Employee } from "@/types";

export interface LoginResult {
  success: boolean;
  error?: string;
  user?: SessionUser;
}

export async function login(employee_id: string, password: string): Promise<LoginResult> {
  try {
    const supabase = await createClient();

    const { data: employee, error } = await supabase
      .from("employees")
      .select("*")
      .eq("employee_id", employee_id)
      .single();

    console.log("Login attempt:", { employee_id, employee, error });

    if (error || !employee) {
      return { success: false, error: `Mã nhân viên không tồn tại. Debug: ${error?.message || 'No data'}` };
    }

    const emp = employee as Employee;

    if (!emp.is_active) {
      return { success: false, error: "Tài khoản đã bị vô hiệu hóa" };
    }

    const isValidPassword = await bcrypt.compare(password, emp.password_hash);
    if (!isValidPassword) {
      return { success: false, error: "Mật khẩu không đúng" };
    }

    const sessionUser: SessionUser = {
      employee_id: emp.employee_id,
      full_name: emp.full_name,
      department: emp.department,
      chuc_vu: emp.chuc_vu,
    };

    const token = await createSession(sessionUser);
    await setSessionCookie(token);

    return { success: true, user: sessionUser };
  } catch {
    return { success: false, error: "Đã xảy ra lỗi, vui lòng thử lại" };
  }
}

export async function logout(): Promise<void> {
  await deleteSessionCookie();
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  return getSession();
}

