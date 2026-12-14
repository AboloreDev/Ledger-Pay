export interface UserResponse {
  id: string;
  email: string;
  name: string;
  status: string
  role: UserRole["role"];
  createdAt: string;
}

export interface UserRole {
  role: "ADMIN" | "MERCHANT";
}