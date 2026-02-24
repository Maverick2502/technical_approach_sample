export interface LoginResponseI {
  access_token: string;
}

export interface GetMeResponseI {
  data: GetMeDataI;
  message: string;
}

export interface GetMeDataI {
  email: string;
  full_name: string;
  id: number;
  is_active: number;
  role: string;
}
