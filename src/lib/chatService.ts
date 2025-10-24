import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  getDoc,
  getDocs,
  limit
} from 'firebase/firestore';
import { db } from './firebase';
import { Chat, Message, User } from '@/types';

// Create a new chat between two users
export const createChat = async (userId1: string, userId2: string): Promise<string> => {
  try {
    // Check if chat already exists
    const existingChatQuery = query(
      collection(db, 'chats'),
      where('participants', 'array-contains', userId1)
    );
    
    const existingChats = await getDocs(existingChatQuery);
    const existingChat = existingChats.docs.find(doc => {
      const data = doc.data();
      return data.participants.includes(userId2);
    });

    if (existingChat) {
      return existingChat.id;
    }

    // Create new chat
    const chatData = {
      participants: [userId1, userId2],
      lastMessageTime: serverTimestamp(),
      unreadCount: {
        [userId1]: 0,
        [userId2]: 0
      },
      createdAt: serverTimestamp()
    };

    const chatRef = await addDoc(collection(db, 'chats'), chatData);
    return chatRef.id;
  } catch (error) {
    console.error('Error creating chat:', error);
    throw error;
  }
};

// Send a message to a chat
export const sendMessage = async (
  chatId: string, 
  senderId: string, 
  content: string, 
  type: 'text' | 'image' | 'file' = 'text'
): Promise<void> => {
  try {
    const messageData = {
      chatId,
      senderId,
      content,
      timestamp: serverTimestamp(),
      isRead: false,
      type
    };

    await addDoc(collection(db, 'messages'), messageData);

    // Update chat's last message and timestamp
    await updateDoc(doc(db, 'chats', chatId), {
      lastMessageTime: serverTimestamp(),
      [`unreadCount.${senderId}`]: 0 // Reset sender's unread count
    });
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

// Mark messages as read
export const markMessagesAsRead = async (chatId: string, userId: string): Promise<void> => {
  try {
    // Update unread count for the user
    await updateDoc(doc(db, 'chats', chatId), {
      [`unreadCount.${userId}`]: 0
    });

    // Mark all messages in the chat as read for this user
    const messagesQuery = query(
      collection(db, 'messages'),
      where('chatId', '==', chatId),
      where('senderId', '!=', userId)
    );

    const messagesSnapshot = await getDocs(messagesQuery);
    const updatePromises = messagesSnapshot.docs.map(messageDoc => 
      updateDoc(messageDoc.ref, { isRead: true })
    );

    await Promise.all(updatePromises);
  } catch (error) {
    console.error('Error marking messages as read:', error);
    throw error;
  }
};

// Get user's chats with real-time updates
export const getUserChats = (userId: string, callback: (chats: Chat[]) => void) => {
  const chatsQuery = query(
    collection(db, 'chats'),
    where('participants', 'array-contains', userId),
    orderBy('lastMessageTime', 'desc')
  );

  return onSnapshot(chatsQuery, async (snapshot) => {
    const chats: Chat[] = [];
    
    for (const chatDoc of snapshot.docs) {
      const chatData = chatDoc.data();
      
      // Get participant details
      const participantIds = chatData.participants.filter((id: string) => id !== userId);
      const participantPromises = participantIds.map(async (participantId: string) => {
        const userDoc = await getDoc(doc(db, 'users', participantId));
        return userDoc.exists() ? { uid: participantId, ...userDoc.data() } : null;
      });
      
      const participants = await Promise.all(participantPromises);
      const otherUser = participants.find(p => p !== null);
      
      // Get last message
      const lastMessageQuery = query(
        collection(db, 'messages'),
        where('chatId', '==', chatDoc.id),
        orderBy('timestamp', 'desc'),
        limit(1)
      );
      
      const lastMessageSnapshot = await getDocs(lastMessageQuery);
      const lastMessage = lastMessageSnapshot.docs[0]?.data();
      
      chats.push({
        chatId: chatDoc.id,
        participants: chatData.participants,
        lastMessage: lastMessage ? {
          messageId: lastMessageSnapshot.docs[0].id,
          chatId: lastMessage.chatId,
          senderId: lastMessage.senderId,
          content: lastMessage.content,
          timestamp: lastMessage.timestamp?.toDate() || new Date(),
          isRead: lastMessage.isRead,
          type: lastMessage.type,
          sender: otherUser
        } : undefined,
        lastMessageTime: chatData.lastMessageTime?.toDate() || new Date(),
        unreadCount: chatData.unreadCount || {},
        createdAt: chatData.createdAt?.toDate() || new Date()
      });
    }
    
    callback(chats);
  });
};

// Get messages for a specific chat
export const getChatMessages = (chatId: string, callback: (messages: Message[]) => void) => {
  const messagesQuery = query(
    collection(db, 'messages'),
    where('chatId', '==', chatId),
    orderBy('timestamp', 'asc')
  );

  return onSnapshot(messagesQuery, async (snapshot) => {
    const messages: Message[] = [];
    
    for (const messageDoc of snapshot.docs) {
      const messageData = messageDoc.data();
      
      // Get sender details
      const senderDoc = await getDoc(doc(db, 'users', messageData.senderId));
      const sender = senderDoc.exists() ? { 
        uid: messageData.senderId, 
        ...senderDoc.data(),
        createdAt: senderDoc.data().createdAt?.toDate() || new Date()
      } as User : undefined;
      
      messages.push({
        messageId: messageDoc.id,
        chatId: messageData.chatId,
        senderId: messageData.senderId,
        sender,
        content: messageData.content,
        timestamp: messageData.timestamp?.toDate() || new Date(),
        isRead: messageData.isRead,
        type: messageData.type
      });
    }
    
    callback(messages);
  });
};

// Search users for starting new chats
export const searchUsersForChat = async (searchTerm: string, currentUserId: string): Promise<User[]> => {
  try {
    const usersQuery = query(collection(db, 'users'));
    const usersSnapshot = await getDocs(usersQuery);
    
    const users = usersSnapshot.docs
      .map(doc => ({ uid: doc.id, ...doc.data() } as User))
      .filter(user => 
        user.uid !== currentUserId && 
        (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         user.username.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    
    return users;
  } catch (error) {
    console.error('Error searching users:', error);
    return [];
  }
};
