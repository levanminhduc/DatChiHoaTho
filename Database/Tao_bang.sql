-- =============================================
-- FACTORY INTERNAL APP - DATABASE SCHEMA
-- =============================================

-- 1. Loại chỉ (Thread Types)
CREATE TABLE IF NOT EXISTS loai_chi (
  id SERIAL PRIMARY KEY,
  ma_loai_chi VARCHAR(50) UNIQUE NOT NULL,
  ten_loai_chi VARCHAR(200) NOT NULL,
  ma_tex VARCHAR(50),
  mo_ta TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Màu chỉ (Thread Colors)
CREATE TABLE IF NOT EXISTS mau_chi (
  id SERIAL PRIMARY KEY,
  loai_chi_id INTEGER REFERENCES loai_chi(id),
  ma_mau_chi VARCHAR(50) UNIQUE NOT NULL,
  ten_mau_chi VARCHAR(200) NOT NULL,
  hex_color VARCHAR(7),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. Nhà cung cấp chỉ (Thread Suppliers)
CREATE TABLE IF NOT EXISTS nha_cung_cap_chi (
  id SERIAL PRIMARY KEY,
  ma_ncc VARCHAR(50) UNIQUE NOT NULL,
  ten_ncc VARCHAR(200) NOT NULL,
  dia_chi TEXT,
  so_dien_thoai VARCHAR(20),
  email VARCHAR(200),
  nguoi_lien_he VARCHAR(200),
  ghi_chu TEXT,
  trang_thai VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 4. Giá màu chỉ theo nhà cung cấp
CREATE TABLE IF NOT EXISTS mau_chi_nha_cung_cap (
  id SERIAL PRIMARY KEY,
  mau_chi_id INTEGER REFERENCES mau_chi(id),
  nha_cung_cap_id INTEGER REFERENCES nha_cung_cap_chi(id),
  ma_san_pham_ncc VARCHAR(100),
  gia_moi_don_vi NUMERIC(15, 2),
  don_vi VARCHAR(20) DEFAULT 'cone',
  lead_time_ngay INTEGER,
  ngay_cap_nhat_gia TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(mau_chi_id, nha_cung_cap_id)
);

-- 5. Đơn đặt chỉ (Thread Orders)
CREATE TABLE IF NOT EXISTS dat_chi (
  id SERIAL PRIMARY KEY,
  ma_don_dat_chi VARCHAR(50) UNIQUE NOT NULL,
  employee_id VARCHAR(50) NOT NULL,
  nha_cung_cap_id INTEGER REFERENCES nha_cung_cap_chi(id),
  loai_chi_id INTEGER REFERENCES loai_chi(id),
  mau_chi_id INTEGER REFERENCES mau_chi(id),
  so_luong NUMERIC(15, 2) NOT NULL,
  don_vi VARCHAR(20) DEFAULT 'cone',
  ngay_dat DATE DEFAULT CURRENT_DATE,
  ngay_can_hang DATE,
  ghi_chu TEXT,
  trang_thai VARCHAR(30) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 6. Loại thùng carton
CREATE TABLE IF NOT EXISTS loai_thung (
  id SERIAL PRIMARY KEY,
  ma_loai_thung VARCHAR(50) UNIQUE NOT NULL,
  ten_loai_thung VARCHAR(200) NOT NULL,
  kich_thuoc VARCHAR(100),
  mo_ta TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 7. Nhà cung cấp thùng
CREATE TABLE IF NOT EXISTS nha_cung_cap_thung (
  id SERIAL PRIMARY KEY,
  ma_ncc VARCHAR(50) UNIQUE NOT NULL,
  ten_ncc VARCHAR(200) NOT NULL,
  dia_chi TEXT,
  so_dien_thoai VARCHAR(20),
  email VARCHAR(200),
  nguoi_lien_he VARCHAR(200),
  trang_thai VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 8. Đơn đặt thùng carton (Carton Orders)
CREATE TABLE IF NOT EXISTS dat_thung (
  id SERIAL PRIMARY KEY,
  ma_don_dat_thung VARCHAR(50) UNIQUE NOT NULL,
  employee_id VARCHAR(50) NOT NULL,
  nha_cung_cap_id INTEGER REFERENCES nha_cung_cap_thung(id),
  loai_thung_id INTEGER REFERENCES loai_thung(id),
  kich_thuoc VARCHAR(100),
  so_luong INTEGER NOT NULL,
  don_vi VARCHAR(20) DEFAULT 'thùng',
  ngay_dat DATE DEFAULT CURRENT_DATE,
  ngay_can_hang DATE,
  ghi_chu TEXT,
  trang_thai VARCHAR(30) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 9. Kho chỉ (Thread Inventory)
CREATE TABLE IF NOT EXISTS kho_chi (
  id SERIAL PRIMARY KEY,
  mau_chi_id INTEGER REFERENCES mau_chi(id),
  nha_cung_cap_id INTEGER REFERENCES nha_cung_cap_chi(id),
  so_luong_ton NUMERIC(15, 2) DEFAULT 0,
  don_vi VARCHAR(20) DEFAULT 'cone',
  vi_tri_kho VARCHAR(100),
  ngay_cap_nhat_gan_nhat TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(mau_chi_id, nha_cung_cap_id)
);

-- 10. Lịch sử xuất nhập kho chỉ
CREATE TABLE IF NOT EXISTS lich_su_xuat_nhap_kho (
  id SERIAL PRIMARY KEY,
  kho_chi_id INTEGER REFERENCES kho_chi(id),
  loai_giao_dich VARCHAR(20) NOT NULL, -- 'nhap' or 'xuat'
  so_luong NUMERIC(15, 2) NOT NULL,
  don_vi VARCHAR(20) DEFAULT 'cone',
  bo_phan_nhan VARCHAR(100),
  nguoi_nhan_id VARCHAR(50),
  nguoi_thuc_hien_id VARCHAR(50) NOT NULL,
  ngay_giao_dich TIMESTAMP DEFAULT NOW(),
  tham_chieu_don VARCHAR(100),
  ghi_chu TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 11. Khách hàng
CREATE TABLE IF NOT EXISTS khach_hang (
  id SERIAL PRIMARY KEY,
  ma_khach_hang VARCHAR(50) UNIQUE NOT NULL,
  ten_khach_hang VARCHAR(200) NOT NULL,
  dia_chi TEXT,
  so_dien_thoai VARCHAR(20),
  email VARCHAR(200),
  nguoi_lien_he VARCHAR(200),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 12. Đơn hàng PO
CREATE TABLE IF NOT EXISTS don_hang_po (
  id SERIAL PRIMARY KEY,
  po_so VARCHAR(50) UNIQUE NOT NULL,
  khach_hang_id INTEGER REFERENCES khach_hang(id),
  ma_hang VARCHAR(100) NOT NULL,
  ten_san_pham VARCHAR(300),
  so_luong INTEGER NOT NULL,
  don_vi VARCHAR(20) DEFAULT 'pcs',
  ngay_dat DATE DEFAULT CURRENT_DATE,
  ngay_giao_du_kien DATE,
  trang_thai VARCHAR(30) DEFAULT 'pending',
  ghi_chu TEXT,
  created_by VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 13. Định mức chỉ (Thread Quota per Style)
CREATE TABLE IF NOT EXISTS dinh_muc_chi (
  id SERIAL PRIMARY KEY,
  ma_hang VARCHAR(100) NOT NULL,
  po_id INTEGER REFERENCES don_hang_po(id),
  loai_chi_id INTEGER REFERENCES loai_chi(id),
  mau_chi_id INTEGER REFERENCES mau_chi(id),
  dinh_muc_tren_1_san_pham NUMERIC(10, 4) NOT NULL,
  don_vi VARCHAR(20) DEFAULT 'm',
  ghi_chu TEXT,
  created_by VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_dat_chi_employee ON dat_chi(employee_id);
CREATE INDEX IF NOT EXISTS idx_dat_chi_trang_thai ON dat_chi(trang_thai);
CREATE INDEX IF NOT EXISTS idx_dat_thung_employee ON dat_thung(employee_id);
CREATE INDEX IF NOT EXISTS idx_kho_chi_mau_chi ON kho_chi(mau_chi_id);
CREATE INDEX IF NOT EXISTS idx_lich_su_kho ON lich_su_xuat_nhap_kho(kho_chi_id);
CREATE INDEX IF NOT EXISTS idx_dinh_muc_ma_hang ON dinh_muc_chi(ma_hang);
CREATE INDEX IF NOT EXISTS idx_don_hang_po_khach_hang ON don_hang_po(khach_hang_id);
