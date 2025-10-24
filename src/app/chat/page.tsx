'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, MessageCircle, Plus, ArrowLeft, Users, Clock, Home, BookOpen, Bell, MessageSquare } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getUserChats, searchUsersForChat, createChat } from '@/lib/chatService';
import { Chat, User as UserType } from '@/types';

export default function ChatPage() {
  const { user, firebaseUser, loading } = useAuth();
  const router = useRouter();
  const [chats, setChats] = useState<Chat[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<UserType[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);

  useEffect(() => {
    if (!loading && !user && !firebaseUser) {
      router.push('/home');
      return;
    }
  }, [user, firebaseUser, loading, router]);

  useEffect(() => {
    if (!user && !firebaseUser) return;

    const unsubscribe = getUserChats(
      user?.uid || firebaseUser?.uid || '',
      (chatsData) => {
        setChats(chatsData);
      }
    );

    return () => unsubscribe();
  }, [user, firebaseUser]);

  const handleSearch = async (term: string) => {
    setSearchTerm(term);
    if (term.trim()) {
      setIsSearching(true);
      const results = await searchUsersForChat(term, user?.uid || firebaseUser?.uid || '');
      setSearchResults(results);
      setIsSearching(false);
    } else {
      setSearchResults([]);
    }
  };

  const startNewChat = async (otherUserId: string) => {
    try {
      const chatId = await createChat(
        user?.uid || firebaseUser?.uid || '',
        otherUserId
      );
      router.push(`/chat/${chatId}`);
    } catch (error) {
      console.error('Error starting chat:', error);
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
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
              <h1 className="text-xl font-bold text-gray-800">Chats</h1>
            </button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNewChat(!showNewChat)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </motion.button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 lg:pb-6">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search chats or start a new conversation..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 bg-white"
            />
          </div>
        </motion.div>

        {/* New Chat Section */}
        {showNewChat && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Start New Chat</h3>
              <button
                onClick={() => setShowNewChat(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="space-y-3">
                {searchResults.map((searchUser) => (
                  <motion.div
                    key={searchUser.uid}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-white">
                          {searchUser.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{searchUser.name}</h4>
                        <p className="text-sm text-gray-500">@{searchUser.username}</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => startNewChat(searchUser.uid)}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Chat
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            ) : searchTerm ? (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No users found matching "{searchTerm}"</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Search for users to start a new chat</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Chats List */}
        {chats.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 text-center shadow-sm"
          >
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No chats yet</h3>
            <p className="text-gray-600 mb-6">Start a conversation with other artists in the community!</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNewChat(true)}
              className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
            >
              Start Your First Chat
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {chats.map((chat, index) => {
              const otherUser = chat.participants.find(id => id !== (user?.uid || firebaseUser?.uid));
              const unreadCount = chat.unreadCount[user?.uid || firebaseUser?.uid || ''] || 0;
              
              return (
                <motion.div
                  key={chat.chatId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => router.push(`/chat/${chat.chatId}`)}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-white">
                          {chat.lastMessage?.sender?.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {chat.lastMessage?.sender?.name || 'Unknown User'}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{formatTime(chat.lastMessageTime)}</span>
                        </div>
                      </div>
                      
                      <p className={`text-sm truncate ${
                        unreadCount > 0 ? 'text-gray-900 font-medium' : 'text-gray-600'
                      }`}>
                        {chat.lastMessage?.content || 'No messages yet'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
          <div className="flex justify-around items-center">
            <a href="/feed" className="flex flex-col items-center p-2 text-gray-600">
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
            </a>
            <a href="/chat" className="flex flex-col items-center p-2 text-blue-500">
              <MessageSquare className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Chat</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
