'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc, arrayUnion, arrayRemove, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getUserData } from '@/lib/userService';
import { Post } from '@/types';
import { Heart, MessageCircle, Share, Settings, Edit, UserPlus, UserMinus, LogOut, Trash2, FileText, Shield, ChevronDown } from 'lucide-react';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    username: user?.username || '',
    bio: user?.bio || '',
  });
  const [showSettings, setShowSettings] = useState(false);

  // Close settings dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const settingsButton = document.querySelector('[data-settings-button]');
      const settingsDropdown = document.querySelector('[data-settings-dropdown]');
      
      if (showSettings && 
          settingsButton && 
          settingsDropdown &&
          !settingsButton.contains(target) && 
          !settingsDropdown.contains(target)) {
        setShowSettings(false);
      }
    };

    if (showSettings) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSettings]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/home');
      return;
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'posts'),
      where('userId', '==', user.uid),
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
      getUserData(user.uid).then(userData => {
        // Populate user data in posts
        const postsWithUsers = postsData.map(post => ({
          ...post,
          user: userData || {
            uid: user.uid,
            name: user.name || 'Unknown User',
            username: user.username || 'unknown',
            email: user.email || '',
            profileImageURL: user.profileImageURL || undefined,
            bio: user.bio || '',
            followers: user.followers || 0,
            following: user.following || 0,
            createdAt: user.createdAt || new Date(),
          }
        }));

        setUserPosts(postsWithUsers);
      });
    });

    return () => unsubscribe();
  }, [user]);

  const handleSaveProfile = async () => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        name: editForm.name,
        username: editForm.username,
        bio: editForm.bio,
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };


  const handleFollow = async () => {
    // This would implement follow/unfollow functionality
    // For now, just a placeholder
    console.log('Follow functionality would be implemented here');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                <span className="text-lg font-bold text-gray-600">AV</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">Art Verse</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button 
                  data-settings-button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Settings className="w-5 h-5" />
                </button>
                
                {showSettings && (
                  <motion.div
                    data-settings-dropdown
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50"
                  >
                    <button
                      onClick={() => {
                        setShowSettings(false);
                        router.push('/about');
                      }}
                      className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center"
                    >
                      <FileText className="w-4 h-4 mr-3" />
                      About Us
                    </button>
                    <button
                      onClick={() => {
                        setShowSettings(false);
                        router.push('/terms');
                      }}
                      className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center"
                    >
                      <FileText className="w-4 h-4 mr-3" />
                      Terms of Service
                    </button>
                    <button
                      onClick={() => {
                        setShowSettings(false);
                        router.push('/privacy');
                      }}
                      className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center"
                    >
                      <Shield className="w-4 h-4 mr-3" />
                      Privacy Policy
                    </button>
                    <hr className="my-2" />
                    <button
                      onClick={() => {
                        setShowSettings(false);
                        router.push('/logout');
                      }}
                      className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Logout
                    </button>
                    <button
                      onClick={() => {
                        setShowSettings(false);
                        router.push('/delete-account');
                      }}
                      className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 flex items-center"
                    >
                      <Trash2 className="w-4 h-4 mr-3" />
                      Delete Account
                    </button>
                  </motion.div>
                )}
              </div>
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
          className="bg-white rounded-2xl p-8 shadow-sm mb-6"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-600">
                {user.name?.charAt(0) || 'U'}
              </span>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-gray-600">@{user.username}</p>
                  {user.bio && (
                    <p className="text-gray-700 mt-2 max-w-md">{user.bio}</p>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 mt-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{userPosts.length}</div>
                  <div className="text-sm text-gray-600">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{user.followers}</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{user.following}</div>
                  <div className="text-sm text-gray-600">Following</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Edit Profile Form */}
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Profile</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 bg-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input
                  type="text"
                  value={editForm.username}
                  onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 bg-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500 bg-white"
                  placeholder="Tell us about yourself..."
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Posts */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">Posts</h2>
          
          {userPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 text-center shadow-sm"
            >
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600">Start sharing your artistic journey with the community!</p>
            </motion.div>
          ) : (
            userPosts.map((post, index) => (
              <motion.div
                key={post.postId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-600">
                      {user.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{user.name}</h3>
                      <span className="text-gray-500 text-sm">@</span>
                      <span className="text-gray-500 text-sm">{user.username}</span>
                      <span className="text-gray-400">·</span>
                      <span className="text-gray-400 text-sm">
                        {post.timestamp.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-800 mb-4 leading-relaxed">{post.content}</p>
                
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm">
                      {Array.isArray(post.likes) ? post.likes.length : post.likes || 0}
                    </span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-700">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm">{post.commentsCount}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-700">
                    <Share className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
