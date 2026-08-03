export enum MessageType {
  INTRODUCTION = 'introduction',
  GENERAL = 'general',
}

export interface Message {
  id: string;
  title: string | null;
  text: string;
  type: MessageType;
  contentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMessageDto {
  title?: string;
  text: string;
  type?: MessageType;
  contentId: string;
}

export interface UpdateMessageDto {
  title?: string;
  text?: string;
  type?: MessageType;
}
