-- =============================================
-- RPC FUNCTIONS FOR RACE CONDITION PREVENTION
-- Migration Date: 2025-12-10
-- =============================================

-- =============================================
-- FUNCTION: nhap_kho_safe
-- Description: Atomic warehouse entry with race condition prevention
-- =============================================
CREATE OR REPLACE FUNCTION nhap_kho_safe(
  p_mau_chi_id INTEGER,
  p_nha_cung_cap_id INTEGER,
  p_so_luong NUMERIC(15, 2),
  p_don_vi VARCHAR(20),
  p_nguoi_thuc_hien_id VARCHAR(50),
  p_tham_chieu_don VARCHAR(100) DEFAULT NULL,
  p_ghi_chu TEXT DEFAULT NULL
) RETURNS JSON AS $$
DECLARE
  v_kho_chi_id INTEGER;
  v_existing_qty NUMERIC(15, 2);
BEGIN
  SELECT id, so_luong_ton INTO v_kho_chi_id, v_existing_qty
  FROM kho_chi
  WHERE mau_chi_id = p_mau_chi_id 
    AND nha_cung_cap_id = p_nha_cung_cap_id
  FOR UPDATE;

  IF v_kho_chi_id IS NULL THEN
    INSERT INTO kho_chi (
      mau_chi_id, 
      nha_cung_cap_id, 
      so_luong_ton, 
      don_vi, 
      ngay_cap_nhat_gan_nhat
    ) VALUES (
      p_mau_chi_id, 
      p_nha_cung_cap_id, 
      p_so_luong, 
      p_don_vi, 
      NOW()
    ) RETURNING id INTO v_kho_chi_id;
  ELSE
    UPDATE kho_chi
    SET so_luong_ton = so_luong_ton + p_so_luong,
        ngay_cap_nhat_gan_nhat = NOW()
    WHERE id = v_kho_chi_id;
  END IF;

  INSERT INTO lich_su_xuat_nhap_kho (
    kho_chi_id,
    loai_giao_dich,
    so_luong,
    don_vi,
    nguoi_thuc_hien_id,
    ngay_giao_dich,
    tham_chieu_don,
    ghi_chu
  ) VALUES (
    v_kho_chi_id,
    'nhap',
    p_so_luong,
    p_don_vi,
    p_nguoi_thuc_hien_id,
    NOW(),
    p_tham_chieu_don,
    p_ghi_chu
  );

  RETURN json_build_object(
    'success', true,
    'kho_chi_id', v_kho_chi_id
  );
EXCEPTION WHEN OTHERS THEN
  RETURN json_build_object(
    'success', false,
    'error', SQLERRM
  );
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- FUNCTION: xuat_kho_safe
-- Description: Atomic warehouse export with stock validation
-- =============================================
CREATE OR REPLACE FUNCTION xuat_kho_safe(
  p_kho_chi_id INTEGER,
  p_so_luong NUMERIC(15, 2),
  p_bo_phan_nhan VARCHAR(100),
  p_nguoi_nhan_id VARCHAR(50),
  p_nguoi_thuc_hien_id VARCHAR(50),
  p_ghi_chu TEXT DEFAULT NULL
) RETURNS JSON AS $$
DECLARE
  v_don_vi VARCHAR(20);
  v_rows_affected INTEGER;
BEGIN
  UPDATE kho_chi
  SET so_luong_ton = so_luong_ton - p_so_luong,
      ngay_cap_nhat_gan_nhat = NOW()
  WHERE id = p_kho_chi_id 
    AND so_luong_ton >= p_so_luong
  RETURNING don_vi INTO v_don_vi;

  GET DIAGNOSTICS v_rows_affected = ROW_COUNT;

  IF v_rows_affected = 0 THEN
    RETURN json_build_object(
      'success', false,
      'error', 'Không đủ số lượng tồn kho hoặc không tìm thấy mục kho'
    );
  END IF;

  INSERT INTO lich_su_xuat_nhap_kho (
    kho_chi_id,
    loai_giao_dich,
    so_luong,
    don_vi,
    bo_phan_nhan,
    nguoi_nhan_id,
    nguoi_thuc_hien_id,
    ngay_giao_dich,
    ghi_chu
  ) VALUES (
    p_kho_chi_id,
    'xuat',
    p_so_luong,
    v_don_vi,
    p_bo_phan_nhan,
    p_nguoi_nhan_id,
    p_nguoi_thuc_hien_id,
    NOW(),
    p_ghi_chu
  );

  RETURN json_build_object(
    'success', true,
    'kho_chi_id', p_kho_chi_id
  );
EXCEPTION WHEN OTHERS THEN
  RETURN json_build_object(
    'success', false,
    'error', SQLERRM
  );
END;
$$ LANGUAGE plpgsql;

