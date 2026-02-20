export type Role = "ADMIN" | "EDITOR" | "VIEWER";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
}
