export type AdminSenderRole = 'SENDER' | 'ADMIN';
export type AdminSenderStatus = 'PENDING' | 'ACTIVE' | 'BLOCKED';

export interface SenderAdmin {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  whatsappNumber: string | null;
  role: AdminSenderRole;
  status: AdminSenderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedSendersResponse {
  items: SenderAdmin[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SenderFilters {
  search?: string;
  status?: AdminSenderStatus | '';
  role?: AdminSenderRole | '';
  page?: number;
  limit?: number;
}