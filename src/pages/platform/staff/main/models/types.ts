export interface StaffResponseI {
  payload: StaffItemI[];
  message: string;
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

export interface StaffItemI {
  email: string;
  full_name: string;
  id: number;
  is_active: boolean;
  role: string;
}

export interface StaffResponseByIdI {
  message: string;
  payload: StaffItemI;
}

export interface StaffFiltersI {
  page?: number;
  search?: string;
}
