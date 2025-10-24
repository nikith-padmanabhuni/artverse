'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc, arrayUnion, arrayRemove, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getMultipleUsers } from '@/lib/userService';
import { User, Post } from '@/types';
import { Search, User as UserIcon, FileText, Heart, MessageCircle, Share, Bell, Home, BookOpen, MessageSquare } from 'lucide-react';

function SearchPageContent() {
  const { user, firebaseUser, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<{
    users: User[];
    posts: Post[];
  }>({ users: [], posts: [] });
  const [isSearching, setIsSearching] = useState(false);
  const [followedUsers, setFollowedUsers] = useState<Set<string>>(new Set());
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    if (!loading && !user && !firebaseUser) {
      router.push('/home');
      return;
    }
  }, [user, firebaseUser, loading, router]);

  // Initialize search term from URL parameters
  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchTerm(query);
    }
  }, [searchParams]);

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

  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults({ users: [], posts: [] });
      return;
    }

    setIsSearching(true);
    const searchLower = searchTerm.toLowerCase();

    // Search users
    const usersQuery = query(collection(db, 'users'));
    const usersUnsubscribe = onSnapshot(usersQuery, (snapshot) => {
      const users = snapshot.docs
        .map(doc => ({
          uid: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
        }))
        .filter((userData: any) => 
          userData.name?.toLowerCase().includes(searchLower) ||
          userData.username?.toLowerCase().includes(searchLower) ||
          userData.bio?.toLowerCase().includes(searchLower)
        ) as User[];
      
      setSearchResults(prev => ({ ...prev, users }));
    });

    // Search posts
    const postsQuery = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    const postsUnsubscribe = onSnapshot(postsQuery, (snapshot) => {
      const postsData = snapshot.docs
        .map(doc => ({
          postId: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate() || new Date(),
          likes: doc.data().likes || [],
        }))
        .filter((postData: any) => 
          postData.content?.toLowerCase().includes(searchLower)
        ) as Post[];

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
        
        setSearchResults(prev => ({ ...prev, posts: postsWithUsers }));
        setIsSearching(false);
      });
    });

    return () => {
      usersUnsubscribe();
      postsUnsubscribe();
    };
  }, [searchTerm]);

  const handleFollow = async (userId: string) => {
    const currentUser = user || firebaseUser;
    if (!currentUser) return;

    try {
      const isFollowing = followedUsers.has(userId);
      
      if (isFollowing) {
        // Unfollow
        await updateDoc(doc(db, 'users', currentUser.uid), {
          following: (user?.following || 0) - 1
        });
        await updateDoc(doc(db, 'users', userId), {
          followers: (searchResults.users.find(u => u.uid === userId)?.followers || 0) - 1
        });
        setFollowedUsers(prev => {
          const newSet = new Set(prev);
          newSet.delete(userId);
          return newSet;
        });
      } else {
        // Follow
        await updateDoc(doc(db, 'users', currentUser.uid), {
          following: (user?.following || 0) + 1
        });
        await updateDoc(doc(db, 'users', userId), {
          followers: (searchResults.users.find(u => u.uid === userId)?.followers || 0) + 1
        });
        setFollowedUsers(prev => new Set(prev).add(userId));
      }
    } catch (error) {
      console.error('Error updating follow status:', error);
    }
  };

  const handleLike = async (postId: string) => {
    const currentUser = user || firebaseUser;
    if (!currentUser) return;

    try {
      const postRef = doc(db, 'posts', postId);
      const isLiked = likedPosts.has(postId);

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
        // Add like
        await updateDoc(postRef, {
          likes: arrayUnion(currentUser.uid),
        });
        setLikedPosts(prev => new Set(prev).add(postId));
      }
    } catch (error) {
      console.error('Error updating like:', error);
    }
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
              <h1 className="text-xl font-bold text-gray-800">Search</h1>
            </button>
            
            <div className="flex items-center space-x-4">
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
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 lg:pb-6">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users, posts, or content..."
                value={searchTerm}
                onChange={(e) => {
                  const value = e.target.value;
                  setSearchTerm(value);
                  // Update URL with search parameter
                  const url = new URL(window.location.href);
                  if (value.trim()) {
                    url.searchParams.set('q', value);
                  } else {
                    url.searchParams.delete('q');
                  }
                  window.history.replaceState({}, '', url.toString());
                }}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500 bg-white"
              />
            {isSearching && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600"></div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Search Results */}
        {searchTerm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Search Results for "{searchTerm}"
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const url = new URL(window.location.href);
                  url.searchParams.set('q', searchTerm);
                  navigator.clipboard.writeText(url.toString());
                  // You could add a toast notification here
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Share className="w-4 h-4" />
                <span>Share Search</span>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Search Results Content */}
        {searchTerm && (
          <div className="space-y-6">
            {/* Users Section */}
            {searchResults.users.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <UserIcon className="w-5 h-5 mr-2" />
                  Users ({searchResults.users.length})
                </h2>
                <div className="space-y-4">
                  {searchResults.users.map((searchUser, index) => (
                    <motion.div
                      key={searchUser.uid}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 hover:shadow-sm transition-all duration-200"
                    >
                      <div 
                        className="flex items-center space-x-4 flex-1 cursor-pointer"
                        onClick={() => router.push(`/user/${searchUser.uid}`)}
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-lg font-bold text-white">
                            {searchUser.name?.charAt(0) || 'U'}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{searchUser.name}</h3>
                          <p className="text-gray-600">@{searchUser.username}</p>
                          {searchUser.bio && (
                            <p className="text-gray-500 text-sm mt-1 line-clamp-2">{searchUser.bio}</p>
                          )}
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>{searchUser.followers} followers</span>
                            <span>{searchUser.following} following</span>
                          </div>
                        </div>
                      </div>
                      {searchUser.uid !== (user?.uid || firebaseUser?.uid) && (
                        <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleFollow(searchUser.uid)}
                            className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                              followedUsers.has(searchUser.uid)
                                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-md'
                            }`}
                          >
                            {followedUsers.has(searchUser.uid) ? 'Following' : 'Follow'}
                          </motion.button>
            {followedUsers.has(searchUser.uid) && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/chat')}
                className="flex items-center space-x-1 px-3 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat</span>
              </motion.button>
            )}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Posts Section */}
            {searchResults.posts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Posts ({searchResults.posts.length})
                </h2>
                <div className="space-y-4">
                  {searchResults.posts.map((post, index) => (
                    <motion.div
                      key={post.postId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50"
                    >
                      <div className="flex items-start space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-gray-600">
                            {post.user?.name?.charAt(0) || 'U'}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold text-gray-900">{post.user?.name || 'User'}</h4>
                            <span className="text-gray-500 text-sm">@{post.user?.username || 'username'}</span>
                            <span className="text-gray-400">·</span>
                            <span className="text-gray-400 text-sm">
                              {post.timestamp.toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-800 mb-3 leading-relaxed">{post.content}</p>
                      
                      <div className="flex items-center space-x-6">
                        <button
                          onClick={() => handleLike(post.postId)}
                          className="flex items-center space-x-2 text-gray-500 hover:text-red-500"
                        >
                          <Heart className="w-4 h-4" />
                          <span className="text-sm">
                            {Array.isArray(post.likes) ? post.likes.length : post.likes || 0}
                          </span>
                        </button>
                        
                        <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-700">
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-sm">{post.commentsCount}</span>
                        </button>
                        
                        <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-700">
                          <Share className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* No Results */}
            {searchTerm && !isSearching && searchResults.users.length === 0 && searchResults.posts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-sm"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600">
                  Try searching for different keywords or check your spelling.
                </p>
              </motion.div>
            )}
          </div>
        )}

        {/* Empty State */}
        {!searchTerm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl p-8 text-center shadow-sm"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Search Art Verse</h3>
            <p className="text-gray-600">
              Find users, posts, and content in the Art Verse community.
            </p>
          </motion.div>
        )}

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
          <div className="flex justify-around items-center">
            <a href="/feed" className="flex flex-col items-center p-2 text-gray-600">
              <Home className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Home</span>
            </a>
            <a href="/search" className="flex flex-col items-center p-2 text-blue-500">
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
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  );
}
