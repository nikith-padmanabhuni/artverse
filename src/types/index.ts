export interface User {
  uid: string;
  name: string;
  username: string;
  email: string;
  profileImageURL?: string;
  bio?: string;
  followers: number;
  following: number;
  createdAt: Date;
}

export interface Post {
  postId: string;
  userId: string;
  content: string;
  timestamp: Date;
  likes: string[]; // Array of user IDs who liked the post
  commentsCount: number;
  user?: User; // Populated user data
  imageURL?: string; // For future image uploads
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  timestamp: Date;
  user?: User; // Populated user data
}

export interface Notification {
  id: string;
  type: 'follow' | 'like' | 'comment';
  fromUserId: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  fromUser?: User; // Populated user data
}

export interface LearningVideo {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  category: string;
  description: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}

export interface Chat {
  chatId: string;
  participants: string[]; // Array of user IDs
  lastMessage?: Message;
  lastMessageTime: Date;
  unreadCount: { [userId: string]: number };
  createdAt: Date;
}

export interface Message {
  messageId: string;
  chatId: string;
  senderId: string;
  sender?: User; // Populated user data
  content: string;
  timestamp: Date;
  isRead: boolean;
  type: 'text' | 'image' | 'file';
}