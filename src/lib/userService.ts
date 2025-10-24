// User service for caching and fetching user data
import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { User } from '@/types';

// Cache for user data to avoid repeated fetches
const userCache = new Map<string, User>();
const pendingFetches = new Map<string, Promise<User | null>>();

export const getUserData = async (userId: string): Promise<User | null> => {
  // Return cached data if available
  if (userCache.has(userId)) {
    return userCache.get(userId)!;
  }

  // Return pending fetch if already in progress
  if (pendingFetches.has(userId)) {
    return pendingFetches.get(userId)!;
  }

  // Create new fetch promise
  const fetchPromise = (async () => {
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const user: User = {
          uid: userId,
          name: userData.name || 'Unknown User',
          username: userData.username || 'unknown',
          email: userData.email || '',
          profileImageURL: userData.profileImageURL,
          bio: userData.bio || '',
          followers: userData.followers || 0,
          following: userData.following || 0,
          createdAt: userData.createdAt?.toDate() || new Date(),
        };
        
        // Cache the user data
        userCache.set(userId, user);
        return user;
      }
      return null;
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    } finally {
      // Remove from pending fetches
      pendingFetches.delete(userId);
    }
  })();

  // Store the promise to prevent duplicate fetches
  pendingFetches.set(userId, fetchPromise);
  
  return fetchPromise;
};

export const getMultipleUsers = async (userIds: string[]): Promise<Map<string, User>> => {
  const users = new Map<string, User>();
  
  // Fetch all users in parallel
  const promises = userIds.map(async (userId) => {
    const user = await getUserData(userId);
    if (user) {
      users.set(userId, user);
    }
  });
  
  await Promise.all(promises);
  return users;
};

export const clearUserCache = (userId?: string) => {
  if (userId) {
    userCache.delete(userId);
  } else {
    userCache.clear();
  }
};

export const preloadUserData = async (userIds: string[]) => {
  // Preload user data for better performance
  await getMultipleUsers(userIds);
};

