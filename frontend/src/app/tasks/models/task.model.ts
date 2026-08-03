export enum TaskStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
}

export interface Task {
  id: string;
  context: string;
  status: TaskStatus;
  contentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  context: string;
  contentId: string;
}

export interface UpdateTaskDto {
  context?: string;
}
