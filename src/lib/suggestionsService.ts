import { collection, query, orderBy, limit, getDocs, where } from 'firebase/firestore';
import { db } from './firebase';
import { User } from '@/types';
import { topArtVideos, getVideosByCategory } from './youtubeService';

// Get suggested users to follow (excluding current user)
export const getSuggestedUsers = async (currentUserId: string, limitCount: number = 4): Promise<User[]> => {
  try {
    const usersQuery = query(
      collection(db, 'users'),
      where('uid', '!=', currentUserId),
      orderBy('followers', 'desc'),
      limit(limitCount)
    );
    
    const usersSnapshot = await getDocs(usersQuery);
    const users = usersSnapshot.docs.map(doc => ({
      uid: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
    })) as User[];
    
    return users;
  } catch (error) {
    console.error('Error fetching suggested users:', error);
    return [];
  }
};

// Get featured tutorials from our YouTube service
export const getFeaturedTutorials = (limitCount: number = 4) => {
  try {
    // Get tutorials from different categories
    const drawingTutorials = getVideosByCategory('drawing').slice(0, 1);
    const paintingTutorials = getVideosByCategory('painting').slice(0, 1);
    const digitalTutorials = getVideosByCategory('digital').slice(0, 1);
    const watercolorTutorials = getVideosByCategory('watercolor').slice(0, 1);
    
    const featuredTutorials = [
      ...drawingTutorials,
      ...paintingTutorials,
      ...digitalTutorials,
      ...watercolorTutorials
    ].slice(0, limitCount);
    
    return featuredTutorials;
  } catch (error) {
    console.error('Error fetching featured tutorials:', error);
    return [];
  }
};

// Get trending tutorials based on view count
export const getTrendingTutorials = (limitCount: number = 4) => {
  try {
    // Sort tutorials by view count (simulated popularity)
    const allTutorials = topArtVideos.sort((a, b) => {
      const aViews = parseInt(a.viewCount.replace(/[^\d]/g, '')) || 0;
      const bViews = parseInt(b.viewCount.replace(/[^\d]/g, '')) || 0;
      return bViews - aViews;
    });
    
    return allTutorials.slice(0, limitCount);
  } catch (error) {
    console.error('Error fetching trending tutorials:', error);
    return [];
  }
};

