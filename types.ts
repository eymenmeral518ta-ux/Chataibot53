
export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
}

export interface Message {
  role: MessageRole;
  text: string;
  imageUrl?: string;
}

export interface User {
  name: string;
  imageUrl: string;
}
