'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, ExternalLink, Heart, Bookmark, Share2 } from 'lucide-react';
import { YouTubeVideo } from '@/lib/youtubeService';

interface VideoPreviewModalProps {
  video: YouTubeVideo | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoPreviewModal({ video, isOpen, onClose }: VideoPreviewModalProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setVideoError(false); // Reset error state when opening
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!video || !isOpen) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatViewCount = (count: string) => {
    return count;
  };

  const getEmbedUrl = (videoUrl: string) => {
    let videoId = '';
    
    // Handle different YouTube URL formats
    if (videoUrl.includes('youtube.com/watch?v=')) {
      videoId = videoUrl.split('v=')[1]?.split('&')[0] || '';
    } else if (videoUrl.includes('youtu.be/')) {
      videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0] || '';
    } else if (videoUrl.includes('youtube.com/embed/')) {
      videoId = videoUrl.split('embed/')[1]?.split('?')[0] || '';
    } else if (videoUrl.includes('youtube.com/playlist')) {
      // For playlists, we'll show a message instead
      return null;
    } else if (videoUrl.includes('youtube.com/channel')) {
      // For channels, we'll show a message instead
      return null;
    } else {
      // Try to extract from the end of the URL
      videoId = videoUrl.split('/').pop()?.split('?')[0] || '';
    }
    
    if (!videoId || videoId.length !== 11) {
      return null;
    }
    
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1&origin=${window.location.origin}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-white ml-0.5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">YouTube Video</h2>
                  <p className="text-sm text-gray-500">Art Tutorial</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative bg-black">
              <div className="aspect-video">
                {getEmbedUrl(video.url) && !videoError ? (
                  <iframe
                    src={getEmbedUrl(video.url)!}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    frameBorder="0"
                    onError={() => setVideoError(true)}
                    onLoad={(e) => {
                      // Check if iframe loaded successfully
                      const iframe = e.target as HTMLIFrameElement;
                      if (iframe.src.includes('youtube.com/embed/')) {
                        // Additional error handling could be added here
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-900">
                    <div className="text-center text-white p-8">
                      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        {videoError ? 'Video Loading Error' : 'Video Preview Not Available'}
                      </h3>
                      <p className="text-gray-300 mb-4">
                        {videoError 
                          ? 'There was an error loading this video. Click below to watch on YouTube.'
                          : video.url.includes('playlist') 
                          ? 'This is a playlist. Click below to view on YouTube.'
                          : video.url.includes('channel')
                          ? 'This is a channel. Click below to visit on YouTube.'
                          : 'Unable to preview this video. Click below to watch on YouTube.'
                        }
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.open(video.url, '_blank')}
                        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                      >
                        Watch on YouTube
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Video Info */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                    {video.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span>{formatViewCount(video.viewCount)} views</span>
                    <span>•</span>
                    <span>{formatDate(video.publishedAt)}</span>
                    <span>•</span>
                    <span>{video.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-gray-600">
                        {video.channelTitle.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium text-gray-900">{video.channelTitle}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 ml-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      isLiked 
                        ? 'bg-red-50 text-red-600' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">Like</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSaved(!isSaved)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      isSaved 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">Save</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigator.share?.({ title: video.title, url: video.url })}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Share</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open(video.url, '_blank')}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm font-medium">Watch on YouTube</span>
                  </motion.button>
                </div>
              </div>

              {/* Description */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">Description</h4>
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    {showFullDescription ? 'Show Less' : 'Show More'}
                  </button>
                </div>
                <p className={`text-gray-700 leading-relaxed ${
                  showFullDescription ? '' : 'line-clamp-3'
                }`}>
                  {video.description}
                </p>
              </div>

              {/* Category Badge */}
              <div className="mt-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${
                  video.category === 'drawing' ? 'from-orange-400 to-red-500 text-white' :
                  video.category === 'painting' ? 'from-blue-400 to-purple-500 text-white' :
                  video.category === 'digital' ? 'from-green-400 to-teal-500 text-white' :
                  video.category === 'watercolor' ? 'from-cyan-400 to-blue-500 text-white' :
                  video.category === 'portrait' ? 'from-pink-400 to-rose-500 text-white' :
                  video.category === 'landscape' ? 'from-emerald-400 to-green-500 text-white' :
                  video.category === 'anime' ? 'from-violet-400 to-purple-500 text-white' :
                  video.category === 'realistic' ? 'from-gray-400 to-slate-500 text-white' :
                  video.category === 'abstract' ? 'from-yellow-400 to-orange-500 text-white' :
                  'from-indigo-400 to-blue-500 text-white'
                }`}>
                  {video.category.charAt(0).toUpperCase() + video.category.slice(1)}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
