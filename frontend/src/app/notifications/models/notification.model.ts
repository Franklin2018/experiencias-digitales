export interface Notification {
  id: string;
  eventSource: string;
  channel: string;
  status: string;
  message: string;
  experienceId: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}
