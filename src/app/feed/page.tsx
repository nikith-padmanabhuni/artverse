'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, doc, updateDoc, arrayUnion, arrayRemove, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Post } from '@/types';
import { Heart, MessageCircle, Share, Plus, Search, Bell, User, Home, BookOpen, Image, MessageSquare } from 'lucide-react';
import CommentModal from '@/components/CommentModal';
import ShareModal from '@/components/ShareModal';
import { getSuggestedUsers, getFeaturedTutorials } from '@/lib/suggestionsService';
import { getMultipleUsers } from '@/lib/userService';

export default function FeedPage() {
  const { user, firebaseUser, loading } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [suggestedUsers, setSuggestedUsers] = useState<any[]>([]);
  const [featuredTutorials, setFeaturedTutorials] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user && !firebaseUser) {
      router.push('/home');
      return;
    }
  }, [user, firebaseUser, loading, router]);

  useEffect(() => {
    if (!user && !firebaseUser) return;

    const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        postId: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
        likes: doc.data().likes || [], // Ensure likes is an array
      })) as Post[];

      // Get unique user IDs from posts
      const userIds = [...new Set(postsData.map(post => post.userId))];
      
      // Fetch user data for all posts asynchronously
      getMultipleUsers(userIds).then(usersMap => {
        // Populate user data in posts
        const postsWithUsers = postsData.map(post => ({
          ...post,
          user: usersMap.get(post.userId) || {
            uid: post.userId,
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

        setPosts(postsWithUsers);
      });
      
      // Update liked posts based on current user
      const currentUserId = (user?.uid || firebaseUser?.uid);
      if (currentUserId) {
        const userLikedPosts = new Set(
          postsData
            .filter(post => {
              // Handle both old (number) and new (array) likes format
              if (Array.isArray(post.likes)) {
                return post.likes.includes(currentUserId);
              }
              return false; // Old format posts are not liked by current user
            })
            .map(post => post.postId)
        );
        setLikedPosts(userLikedPosts);
      }
    });

    return () => unsubscribe();
  }, [user, firebaseUser]);

  // Track unread notifications
  useEffect(() => {
    if (!user && !firebaseUser) return;

    const notificationsQuery = query(
      collection(db, 'notifications'),
      where('userId', '==', user?.uid || firebaseUser?.uid),
      where('isRead', '==', false)
    );

    const unsubscribe = onSnapshot(notificationsQuery, (snapshot) => {
      setUnreadNotifications(snapshot.docs.length);
    });

    return () => unsubscribe();
  }, [user, firebaseUser]);

  // Load suggestions data
  useEffect(() => {
    const loadSuggestions = async () => {
      if (!user && !firebaseUser) return;
      
      try {
        const currentUserId = user?.uid || firebaseUser?.uid || '';
        const users = await getSuggestedUsers(currentUserId, 4);
        const tutorials = getFeaturedTutorials(4);
        
        setSuggestedUsers(users);
        setFeaturedTutorials(tutorials);
      } catch (error) {
        console.error('Error loading suggestions:', error);
      }
    };

    loadSuggestions();
  }, [user, firebaseUser]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentUser = user || firebaseUser;
    if (!currentUser || !newPost.trim()) return;

    setIsCreatingPost(true);
    try {
      await addDoc(collection(db, 'posts'), {
        userId: currentUser.uid,
        content: newPost.trim(),
        timestamp: serverTimestamp(),
        likes: [],
        commentsCount: 0,
      });
      setNewPost('');
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setIsCreatingPost(false);
    }
  };

  const handleLike = async (postId: string) => {
    const currentUser = user || firebaseUser;
    if (!currentUser) return;

    const postRef = doc(db, 'posts', postId);
    const isLiked = likedPosts.has(postId);

    try {
      if (isLiked) {
        // Remove like
        await updateDoc(postRef, {
          likes: arrayRemove(currentUser.uid),
        });
        setLikedPosts(prev => {
          const newSet = new Set(prev);
          newSet.delete(postId);
          return newSet;
        });
      } else {
        // Add like - this will automatically convert old format to new format
        await updateDoc(postRef, {
          likes: arrayUnion(currentUser.uid),
        });
        setLikedPosts(prev => new Set(prev).add(postId));
      }
    } catch (error) {
      console.error('Error updating like:', error);
    }
  };

  const handleComment = (post: Post) => {
    setSelectedPost(post);
    setIsCommentModalOpen(true);
  };

  const handleShare = (post: Post) => {
    setSelectedPost(post);
    setIsShareModalOpen(true);
  };

  const handleCommentAdded = () => {
    // Comment count is now automatically updated in the database
    // No need for manual state update
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  if (!user && !firebaseUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button 
              onClick={() => router.push('/home')}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-lg font-bold text-white">AV</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">Art Verse</h1>
            </button>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/search')}
                className="p-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Search className="w-6 h-6" />
              </button>
              <button 
                onClick={() => router.push('/notifications')}
                className="p-3 text-gray-600 hover:text-gray-800 relative hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {unreadNotifications > 9 ? '9+' : unreadNotifications}
                  </span>
                )}
              </button>
              <button 
                onClick={() => router.push('/profile')}
                className="p-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <User className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Hidden on mobile, visible on desktop */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <nav className="space-y-2">
                <a href="/feed" className="flex items-center p-3 text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-md">
                  <Home className="w-6 h-6 mr-3" />
                  Home
                </a>
                <a href="/search" className="flex items-center p-3 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl transition-all duration-200">
                  <Search className="w-6 h-6 mr-3" />
                  Search
                </a>
                <a href="/learn" className="flex items-center p-3 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl transition-all duration-200">
                  <BookOpen className="w-6 h-6 mr-3" />
                  Learn
                </a>
                <a href="/notifications" className="flex items-center p-3 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl transition-all duration-200 relative">
                  <Bell className="w-6 h-6 mr-3" />
                  Notifications
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {unreadNotifications > 9 ? '9+' : unreadNotifications}
                    </span>
                  )}
                </a>
                <a href="/chat" className="flex items-center p-3 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl transition-all duration-200">
                  <MessageSquare className="w-6 h-6 mr-3" />
                  Chat
                </a>
                <a href="/profile" className="flex items-center p-3 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 rounded-xl transition-all duration-200">
                  <User className="w-6 h-6 mr-3" />
                  Profile
                </a>
              </nav>
            </motion.div>

            {/* Follow Suggestions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2 text-blue-500" />
                Popular Artists
              </h3>
              <div className="space-y-3">
                {suggestedUsers.length > 0 ? (
                  suggestedUsers.map((artist, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-white">{artist.name?.charAt(0) || 'U'}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{artist.name || 'User'}</p>
                          <p className="text-xs text-gray-500">{artist.followers || 0} followers</p>
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600 transition-colors">
                        Follow
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">Discover amazing artists in the community</p>
                    <a href="/search" className="inline-block mt-3 px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors">
                      Explore Artists
                    </a>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Learn Suggestions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-green-500" />
                Featured Tutorials
              </h3>
              <div className="space-y-3">
                {featuredTutorials.length > 0 ? (
                  featuredTutorials.map((tutorial, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => window.open(tutorial.url, '_blank')}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                          {tutorial.category}
                        </span>
                        <span className="text-xs text-gray-500">{tutorial.duration}</span>
                      </div>
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{tutorial.title}</h4>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>👁️ {tutorial.viewCount} views</span>
                        <span>{tutorial.channelTitle}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">Explore our curated art tutorials</p>
                    <a href="/learn" className="inline-block mt-3 px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors">
                      Browse Tutorials
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 pb-20 lg:pb-6">
            {/* Create Post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-sm mb-6 border border-gray-100"
            >
              <form onSubmit={handleCreatePost} className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">
                      {(user?.name || firebaseUser?.displayName)?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      placeholder="What's on your mind? Share your artistic journey..."
                      className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base leading-relaxed text-gray-900 placeholder-gray-500 bg-white"
                      rows={3}
                    />
                  </div>
                </div>
                
                {/* Image Upload Placeholder */}
                <div className="flex items-center space-x-4 ml-13">
                  <button
                    type="button"
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Image className="w-4 h-4" />
                    <span className="text-sm">Add Image (Coming Soon)</span>
                  </button>
                </div>
                
                <div className="flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={!newPost.trim() || isCreatingPost}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {isCreatingPost ? 'Posting...' : 'Post'}
                  </motion.button>
                </div>
              </form>
            </motion.div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {posts.map((post, index) => (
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
                        {post.user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">
                          {post.user?.name || 'User'}
                        </h3>
                        <span className="text-gray-500 text-sm">@</span>
                        <span className="text-gray-500 text-sm">
                          {post.user?.username || 'username'}
                        </span>
                        <span className="text-gray-400">·</span>
                        <span className="text-gray-400 text-sm">
                          {post.timestamp.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-900 mb-4 leading-relaxed text-base">
                    {post.content}
                  </p>
                  
                  <div className="flex items-center space-x-6">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleLike(post.postId)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                        likedPosts.has(post.postId) 
                          ? 'text-red-500 bg-red-50' 
                          : 'text-gray-500 hover:text-red-500 hover:bg-red-50'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${likedPosts.has(post.postId) ? 'fill-current' : ''}`} />
                      <span className="text-sm font-medium">
                        {Array.isArray(post.likes) ? post.likes.length : post.likes || 0}
                      </span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleComment(post)}
                      className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-500 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.commentsCount || 0}</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleShare(post)}
                      className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-500 hover:text-green-500 hover:bg-green-50 transition-colors"
                    >
                      <Share className="w-5 h-5" />
                      <span className="text-sm font-medium">Share</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Comment Modal */}
      {selectedPost && (
        <CommentModal
          postId={selectedPost.postId}
          isOpen={isCommentModalOpen}
          onClose={() => {
            setIsCommentModalOpen(false);
            setSelectedPost(null);
          }}
          onCommentAdded={handleCommentAdded}
        />
      )}

              {/* Share Modal */}
              {selectedPost && (
                <ShareModal
                  isOpen={isShareModalOpen}
                  onClose={() => {
                    setIsShareModalOpen(false);
                    setSelectedPost(null);
                  }}
                  postId={selectedPost.postId}
                  postContent={selectedPost.content}
                />
              )}

              {/* Mobile Bottom Navigation */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
                <div className="flex justify-around items-center">
                  <a href="/feed" className="flex flex-col items-center p-2 text-blue-500">
                    <Home className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Home</span>
                  </a>
                  <a href="/search" className="flex flex-col items-center p-2 text-gray-600">
                    <Search className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Search</span>
                  </a>
                  <a href="/learn" className="flex flex-col items-center p-2 text-gray-600">
                    <BookOpen className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Learn</span>
                  </a>
                  <a href="/notifications" className="flex flex-col items-center p-2 text-gray-600 relative">
                    <Bell className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Alerts</span>
                    {unreadNotifications > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">
                        {unreadNotifications > 9 ? '9+' : unreadNotifications}
                      </span>
                    )}
                  </a>
                  <a href="/chat" className="flex flex-col items-center p-2 text-gray-600">
                    <MessageSquare className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Chat</span>
                  </a>
                </div>
              </div>
            </div>
          );
        }
