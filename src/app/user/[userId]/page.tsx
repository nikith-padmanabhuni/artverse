'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc, updateDoc, collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getUserData } from '@/lib/userService';
import { User, Post } from '@/types';
import { ArrowLeft, User as UserIcon, MessageCircle, Heart, Share, Calendar, MapPin, Link as LinkIcon } from 'lucide-react';

export default function UserDetailPage() {
  const { user, firebaseUser, loading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const userId = params.userId as string;
  
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowLoading, setIsFollowLoading] = useState(false);

  useEffect(() => {
    if (!loading && !user && !firebaseUser) {
      router.push('/home');
      return;
    }
  }, [user, firebaseUser, loading, router]);

  useEffect(() => {
    if (!userId) return;

    const fetchUserData = async () => {
      try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setProfileUser({
            uid: userId,
            name: userData.name,
            username: userData.username,
            email: userData.email,
            profileImageURL: userData.profileImageURL,
            bio: userData.bio,
            followers: userData.followers || 0,
            following: userData.following || 0,
            createdAt: userData.createdAt?.toDate() || new Date(),
          });
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'posts'),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        postId: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
        likes: doc.data().likes || [],
      })) as Post[];

      // Get user data for the posts asynchronously
      getUserData(userId).then(userData => {
        // Populate user data in posts
        const postsWithUsers = postsData.map(post => ({
          ...post,
          user: userData || {
            uid: userId,
            name: 'Unknown User',
            username: 'unknown',
            email: '',
            profileImageURL: undefined,
            bio: '',
            followers: 0,
            following: 0,
            createdAt: new Date(),
          }
        }));

        setUserPosts(postsWithUsers);
      });
    });

    return () => unsubscribe();
  }, [userId]);

  const handleFollow = async () => {
    if (!user && !firebaseUser) return;
    
    const currentUserId = user?.uid || firebaseUser?.uid;
    if (!currentUserId) return;
    
    setIsFollowLoading(true);
    try {
      const isCurrentlyFollowing = isFollowing;
      
      if (isCurrentlyFollowing) {
        // Unfollow
        await updateDoc(doc(db, 'users', currentUserId), {
          following: (user?.following || 0) - 1
        });
        await updateDoc(doc(db, 'users', userId), {
          followers: (profileUser?.followers || 0) - 1
        });
        setIsFollowing(false);
        setProfileUser(prev => prev ? { ...prev, followers: prev.followers - 1 } : null);
      } else {
        // Follow
        await updateDoc(doc(db, 'users', currentUserId), {
          following: (user?.following || 0) + 1
        });
        await updateDoc(doc(db, 'users', userId), {
          followers: (profileUser?.followers || 0) + 1
        });
        setIsFollowing(true);
        setProfileUser(prev => prev ? { ...prev, followers: prev.followers + 1 } : null);
      }
    } catch (error) {
      console.error('Error updating follow status:', error);
    } finally {
      setIsFollowLoading(false);
    }
  };

  const handleChat = () => {
    // Show coming soon modal or redirect
    alert('Chat feature coming soon! 🚀');
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">User not found</h1>
          <p className="text-gray-600 mb-4">The user you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push('/search')}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Go to Search
          </button>
        </div>
      </div>
    );
  }

  const isOwnProfile = (user?.uid || firebaseUser?.uid) === userId;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.back()}
                className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => router.push('/home')}
                className="flex items-center hover:opacity-80 transition-opacity"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-lg font-bold text-white">AV</span>
                </div>
                <h1 className="text-xl font-bold text-gray-800">Art Verse</h1>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-sm mb-6 border border-gray-100"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold text-white">
                {profileUser.name?.charAt(0) || 'U'}
              </span>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{profileUser.name}</h1>
                  <p className="text-gray-600 text-lg">@{profileUser.username}</p>
                  {profileUser.bio && (
                    <p className="text-gray-700 mt-2 max-w-md">{profileUser.bio}</p>
                  )}
                </div>
                
                {!isOwnProfile && (
                  <div className="flex items-center space-x-3 mt-4 md:mt-0">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleFollow}
                      disabled={isFollowLoading}
                      className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                        isFollowing
                          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-md'
                      }`}
                    >
                      {isFollowLoading ? 'Loading...' : isFollowing ? 'Following' : 'Follow'}
                    </motion.button>
                    
                    {isFollowing && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleChat}
                        className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors shadow-md"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Chat</span>
                      </motion.button>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-6 mt-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{userPosts.length}</div>
                  <div className="text-sm text-gray-600">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{profileUser.followers}</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{profileUser.following}</div>
                  <div className="text-sm text-gray-600">Following</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-600">Joined</div>
                  <div className="text-sm text-gray-900">{profileUser.createdAt.toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Posts */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">Posts</h2>
          
          {userPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 text-center shadow-sm"
            >
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600">
                {isOwnProfile ? "You haven't posted anything yet." : `${profileUser.name} hasn't posted anything yet.`}
              </p>
            </motion.div>
          ) : (
            userPosts.map((post, index) => (
              <motion.div
                key={post.postId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">
                      {profileUser.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{profileUser.name}</h3>
                      <span className="text-gray-500 text-sm">@</span>
                      <span className="text-gray-500 text-sm">{profileUser.username}</span>
                      <span className="text-gray-400">·</span>
                      <span className="text-gray-400 text-sm">
                        {post.timestamp.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-900 mb-4 leading-relaxed text-base">{post.content}</p>
                
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm">
                      {Array.isArray(post.likes) ? post.likes.length : post.likes || 0}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-gray-500">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm">{post.commentsCount}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Share className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
