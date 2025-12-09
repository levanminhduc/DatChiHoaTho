export interface Employee {
  employee_id: string;
  full_name: string;
  department: string;
  chuc_vu: string;
  password_hash: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SessionUser {
  employee_id: string;
  full_name: string;
  department: string;
  chuc_vu: string;
}

