export * from "./employee";
export * from "./loai-chi";
export * from "./mau-chi";
export * from "./nha-cung-cap";
export * from "./dat-chi";
export * from "./dat-thung";
export * from "./kho-chi";
export * from "./don-hang-po";
export * from "./dinh-muc-chi";

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: Pagination;
}

