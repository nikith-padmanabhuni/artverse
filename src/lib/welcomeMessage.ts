import { doc, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export const sendWelcomeMessage = async (newUserId: string, newUserName: string) => {
  try {
    // Create a welcome notification for the new user
    await addDoc(collection(db, 'notifications'), {
      userId: newUserId,
      type: 'welcome',
      fromUserId: 'system', // System message
      message: `Welcome to Art Verse, ${newUserName}! 🎨 I'm Nikith Padmanabhuni, the founder of this creative community. I'm excited to have you join us! Feel free to explore, share your art, and connect with fellow artists. If you have any questions, don't hesitate to reach out. Happy creating! ✨`,
      timestamp: serverTimestamp(),
      isRead: false,
    });

    // Also create a welcome post from the founder
    await addDoc(collection(db, 'posts'), {
      userId: 'system', // System post
      content: `🎉 Welcome to Art Verse, ${newUserName}! I'm Nikith Padmanabhuni, and I'm thrilled you've joined our creative community. This is your space to share your artistic journey, learn from others, and grow as an artist. Don't hesitate to reach out if you need any help getting started. Let's create something amazing together! 🎨✨`,
      timestamp: serverTimestamp(),
      likes: 0,
      commentsCount: 0,
    });

    console.log('Welcome message sent to:', newUserName);
  } catch (error) {
    console.error('Error sending welcome message:', error);
  }
};
