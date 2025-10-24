'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Search, Play, Bookmark, ExternalLink, Clock, Eye, User, Heart, Share2, Home, Bell, MessageSquare, BookOpen } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { topArtVideos, artCategories, getVideosByCategory, searchVideos, YouTubeVideo } from '@/lib/youtubeService';
import VideoPreviewModal from '@/components/VideoPreviewModal';

function LearnPageContent() {
  const { user, firebaseUser, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<YouTubeVideo[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [savedVideos, setSavedVideos] = useState<Set<string>>(new Set());
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!loading && !user && !firebaseUser) {
      router.push('/home');
      return;
    }
  }, [user, firebaseUser, loading, router]);

  useEffect(() => {
    // Load all videos initially
    setVideos(topArtVideos);
    setFilteredVideos(topArtVideos);
  }, []);

  // Initialize from URL parameters
  useEffect(() => {
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    
    if (query) {
      setSearchTerm(query);
    }
    if (category) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  useEffect(() => {
    let filtered = videos;

    // Filter by category first
    if (selectedCategory !== 'all') {
      filtered = getVideosByCategory(selectedCategory);
    }

    // Then filter by search term
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(video => 
        video.title.toLowerCase().includes(searchLower) ||
        video.description.toLowerCase().includes(searchLower) ||
        video.channelTitle.toLowerCase().includes(searchLower)
      );
    }

    setFilteredVideos(filtered);
  }, [selectedCategory, searchTerm, videos]);

  const handleVideoClick = (video: YouTubeVideo) => {
    setSelectedVideo(video);
    setIsPreviewOpen(true);
  };

  const handleSaveVideo = (videoId: string) => {
    setSavedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
      } else {
        newSet.add(videoId);
      }
      return newSet;
    });
  };

  const handleLikeVideo = (videoId: string) => {
    setLikedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
      } else {
        newSet.add(videoId);
      }
      return newSet;
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button 
              onClick={() => router.push('/home')}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-lg font-bold text-white">AV</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">Learn</h1>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 lg:pb-6">
        {/* Search and Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for tutorials..."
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
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 bg-white"
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              {artCategories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 hover:shadow-md border border-gray-200'
                  }`}
                >
                  {category.name}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredVideos.length} of {topArtVideos.length} art tutorials
          </p>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gray-200 overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleVideoClick(video)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white bg-opacity-90 rounded-full p-3 shadow-lg"
                  >
                    <Play className="w-6 h-6 text-gray-800 ml-0.5" />
                  </motion.button>
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${
                    video.category === 'drawing' ? 'from-orange-400 to-red-500' :
                    video.category === 'painting' ? 'from-blue-400 to-purple-500' :
                    video.category === 'digital' ? 'from-green-400 to-teal-500' :
                    video.category === 'watercolor' ? 'from-cyan-400 to-blue-500' :
                    video.category === 'portrait' ? 'from-pink-400 to-rose-500' :
                    video.category === 'landscape' ? 'from-emerald-400 to-green-500' :
                    video.category === 'anime' ? 'from-violet-400 to-purple-500' :
                    video.category === 'realistic' ? 'from-gray-400 to-slate-500' :
                    video.category === 'abstract' ? 'from-yellow-400 to-orange-500' :
                    'from-indigo-400 to-blue-500'
                  } text-white`}>
                    {video.category.charAt(0).toUpperCase() + video.category.slice(1)}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </span>
                </div>
              </div>

              {/* Video Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight">
                  {video.title}
                </h3>
                
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-xs font-semibold text-gray-600">
                      {video.channelTitle.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">{video.channelTitle}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{video.viewCount}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{video.duration}</span>
                    </div>
                  </div>
                  <span>{formatDate(video.publishedAt)}</span>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {video.description}
                </p>

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleLikeVideo(video.id)}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        likedVideos.has(video.id)
                          ? 'bg-red-50 text-red-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedVideos.has(video.id) ? 'fill-current' : ''}`} />
                      <span>Like</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSaveVideo(video.id)}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        savedVideos.has(video.id)
                          ? 'bg-blue-50 text-blue-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${savedVideos.has(video.id) ? 'fill-current' : ''}`} />
                      <span>Save</span>
                    </motion.button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open(video.url, '_blank')}
                    className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Watch</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredVideos.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 text-center shadow-sm"
          >
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No tutorials found</h3>
            <p className="text-gray-600">Try adjusting your search terms or browse different categories.</p>
          </motion.div>
        )}
      </div>

      {/* Video Preview Modal */}
      <VideoPreviewModal
        video={selectedVideo}
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setSelectedVideo(null);
        }}
      />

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
          <a href="/learn" className="flex flex-col items-center p-2 text-blue-500">
            <BookOpen className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Learn</span>
          </a>
          <a href="/notifications" className="flex flex-col items-center p-2 text-gray-600 relative">
            <Bell className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Alerts</span>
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

export default function LearnPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <LearnPageContent />
    </Suspense>
  );
}