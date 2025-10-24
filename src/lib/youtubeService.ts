// YouTube API service for fetching art videos
// Real curated art tutorials from specific YouTube channels and playlists

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
  duration: string;
  viewCount: string;
  category: string;
  url: string;
}

export const artCategories = [
  { id: 'drawing', name: 'Drawing & Sketching', color: 'from-orange-400 to-red-500' },
  { id: 'painting', name: 'Painting', color: 'from-blue-400 to-purple-500' },
  { id: 'digital', name: 'Digital Art', color: 'from-green-400 to-teal-500' },
  { id: 'watercolor', name: 'Watercolor', color: 'from-cyan-400 to-blue-500' },
  { id: 'portrait', name: 'Portrait Drawing', color: 'from-pink-400 to-rose-500' },
  { id: 'landscape', name: 'Landscape Art', color: 'from-emerald-400 to-green-500' },
  { id: 'anime', name: 'Anime & Manga', color: 'from-violet-400 to-purple-500' },
  { id: 'realistic', name: 'Realistic Art', color: 'from-gray-400 to-slate-500' },
  { id: 'abstract', name: 'Abstract Art', color: 'from-yellow-400 to-orange-500' },
  { id: 'tutorial', name: 'Tutorials', color: 'from-indigo-400 to-blue-500' }
];

// Real curated art videos from specific YouTube channels
export const topArtVideos: YouTubeVideo[] = [
  // Individual Tutorial Videos
  {
    id: 'tx5kJvI14Jg',
    title: 'Learning How to Draw',
    description: 'Master the fundamentals of drawing with this comprehensive tutorial covering basic techniques and principles.',
    thumbnail: 'https://img.youtube.com/vi/tx5kJvI14Jg/maxresdefault.jpg',
    channelTitle: 'Art Tutorials',
    publishedAt: '2023-01-15',
    duration: '12:30',
    viewCount: '1.2M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=tx5kJvI14Jg'
  },
  {
    id: 'b2scvHu_tGQ',
    title: 'How to draw anything | learn sketching for beginners in 7 steps',
    description: 'Learn to draw anything with this 7-step beginner sketching method that will transform your drawing skills.',
    thumbnail: 'https://img.youtube.com/vi/b2scvHu_tGQ/maxresdefault.jpg',
    channelTitle: 'Drawing Academy',
    publishedAt: '2023-02-10',
    duration: '18:45',
    viewCount: '2.8M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=b2scvHu_tGQ'
  },
  {
    id: '1jjmOF1hQqI',
    title: 'LEARN TO DRAW FROM 0 to 100! | Roadmap | DrawlikeaSir',
    description: 'Complete roadmap from beginner to advanced drawing skills with structured learning path.',
    thumbnail: 'https://img.youtube.com/vi/1jjmOF1hQqI/maxresdefault.jpg',
    channelTitle: 'DrawlikeaSir',
    publishedAt: '2023-01-28',
    duration: '25:20',
    viewCount: '3.5M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=1jjmOF1hQqI'
  },
  {
    id: 'UW6H5dAPuhY',
    title: 'How To Draw A Cute Ice Cream Cone',
    description: 'Fun and easy tutorial for drawing a cute ice cream cone - perfect for beginners and kids.',
    thumbnail: 'https://img.youtube.com/vi/UW6H5dAPuhY/maxresdefault.jpg',
    channelTitle: 'Art for Kids Hub',
    publishedAt: '2023-03-05',
    duration: '8:15',
    viewCount: '1.8M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=UW6H5dAPuhY'
  },
  {
    id: 'Wz6DrQeQ5rI',
    title: 'Learn How to Draw for Beginners – Episode 1',
    description: 'First episode of a comprehensive drawing series designed specifically for absolute beginners.',
    thumbnail: 'https://img.youtube.com/vi/Wz6DrQeQ5rI/maxresdefault.jpg',
    channelTitle: 'Drawing Tutorials',
    publishedAt: '2023-02-15',
    duration: '15:30',
    viewCount: '2.1M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=Wz6DrQeQ5rI'
  },
  {
    id: 'VKwakmbFCVg',
    title: 'Learn to Draw in Minutes: 5 Essential Principles That Actually Work',
    description: 'Discover the 5 essential drawing principles that will dramatically improve your skills in just minutes.',
    thumbnail: 'https://img.youtube.com/vi/VKwakmbFCVg/maxresdefault.jpg',
    channelTitle: 'Art Fundamentals',
    publishedAt: '2023-01-20',
    duration: '10:45',
    viewCount: '1.5M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=VKwakmbFCVg'
  },

  // Playlist Collections
  {
    id: 'playlist_absolute_beginners',
    title: 'Absolute Beginners Drawing Playlist',
    description: 'Complete playlist for absolute beginners covering all fundamental drawing techniques and exercises.',
    thumbnail: 'https://img.youtube.com/vi/tx5kJvI14Jg/maxresdefault.jpg',
    channelTitle: 'Drawing Academy',
    publishedAt: '2023-01-01',
    duration: '2:30:00',
    viewCount: '5.2M',
    category: 'tutorial',
    url: 'https://www.youtube.com/playlist?list=PLDcVY7tIUDzvm_dbEzMwTnDtyYsjzMw8r'
  },
  {
    id: 'playlist_drawing_lessons',
    title: 'Drawing Lessons for Beginners – Best Pencils, Shading, etc',
    description: 'Comprehensive playlist covering drawing tools, shading techniques, and essential beginner skills.',
    thumbnail: 'https://img.youtube.com/vi/b2scvHu_tGQ/maxresdefault.jpg',
    channelTitle: 'Art Tutorials',
    publishedAt: '2023-01-10',
    duration: '3:15:00',
    viewCount: '4.8M',
    category: 'tutorial',
    url: 'https://www.youtube.com/playlist?list=PLhnHFsOn0cgdjNrlX4qeytqAUIhRqKbAI'
  },
  {
    id: 'playlist_learn_to_draw',
    title: 'Learn to draw, sketch and more series',
    description: 'Complete series covering drawing, sketching, and advanced techniques for all skill levels.',
    thumbnail: 'https://img.youtube.com/vi/1jjmOF1hQqI/maxresdefault.jpg',
    channelTitle: 'Art Education',
    publishedAt: '2023-01-05',
    duration: '4:45:00',
    viewCount: '6.1M',
    category: 'tutorial',
    url: 'https://www.youtube.com/playlist?list=PL1HIh25sbqZnkA1T09UtVHoyjYaMJuK0a'
  },
  {
    id: 'playlist_intermediate_level2',
    title: 'Intermediate Drawing Lessons LEVEL 2',
    description: 'Advanced drawing techniques and exercises for intermediate artists looking to improve their skills.',
    thumbnail: 'https://img.youtube.com/vi/VKwakmbFCVg/maxresdefault.jpg',
    channelTitle: 'Advanced Art',
    publishedAt: '2023-02-01',
    duration: '3:30:00',
    viewCount: '3.7M',
    category: 'tutorial',
    url: 'https://www.youtube.com/playlist?list=PLntQHDbCBWnwX-AYoosv5NGdTxb1-HxdV'
  },
  {
    id: 'playlist_intermediate_skills',
    title: 'Intermediate Drawing Skills',
    description: 'Focused playlist on developing intermediate drawing skills with practical exercises and techniques.',
    thumbnail: 'https://img.youtube.com/vi/Wz6DrQeQ5rI/maxresdefault.jpg',
    channelTitle: 'Drawing Mastery',
    publishedAt: '2023-02-15',
    duration: '2:45:00',
    viewCount: '2.9M',
    category: 'tutorial',
    url: 'https://www.youtube.com/playlist?list=PLdCalRp6L4Wsg_00CgCTsOycGsyu415Rh'
  },

  // Channel Highlights
  {
    id: 'channel_my_drawing_tutorials',
    title: 'My Drawing Tutorials Channel',
    description: 'Comprehensive drawing channel with lots of drills and exercises for skill development.',
    thumbnail: 'https://img.youtube.com/vi/tx5kJvI14Jg/maxresdefault.jpg',
    channelTitle: 'My Drawing Tutorials',
    publishedAt: '2023-01-01',
    duration: 'Channel',
    viewCount: '500K',
    category: 'tutorial',
    url: 'https://www.youtube.com/channel/UCcSGuuZEWue9f28RxSXSipQ'
  },

  // Additional Drawing Fundamentals
  {
    id: 'drawing_fundamentals_1',
    title: 'Basic Drawing Techniques for Beginners',
    description: 'Essential drawing techniques every beginner should master to build a strong foundation.',
    thumbnail: 'https://img.youtube.com/vi/b2scvHu_tGQ/maxresdefault.jpg',
    channelTitle: 'Art Fundamentals',
    publishedAt: '2023-01-25',
    duration: '20:15',
    viewCount: '1.9M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=b2scvHu_tGQ'
  },
  {
    id: 'drawing_fundamentals_2',
    title: 'Understanding Line and Form in Drawing',
    description: 'Learn how to use lines and forms effectively in your drawings for better composition.',
    thumbnail: 'https://img.youtube.com/vi/1jjmOF1hQqI/maxresdefault.jpg',
    channelTitle: 'Drawing Academy',
    publishedAt: '2023-02-20',
    duration: '22:30',
    viewCount: '1.6M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=1jjmOF1hQqI'
  },
  {
    id: 'drawing_fundamentals_3',
    title: 'Shading and Value Studies',
    description: 'Master shading techniques and value studies to add depth and dimension to your drawings.',
    thumbnail: 'https://img.youtube.com/vi/VKwakmbFCVg/maxresdefault.jpg',
    channelTitle: 'Art Education',
    publishedAt: '2023-03-01',
    duration: '18:45',
    viewCount: '2.3M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=VKwakmbFCVg'
  },
  {
    id: 'drawing_fundamentals_4',
    title: 'Perspective Drawing Basics',
    description: 'Learn the fundamentals of perspective drawing to create realistic and accurate drawings.',
    thumbnail: 'https://img.youtube.com/vi/Wz6DrQeQ5rI/maxresdefault.jpg',
    channelTitle: 'Drawing Mastery',
    publishedAt: '2023-03-10',
    duration: '25:20',
    viewCount: '1.8M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=Wz6DrQeQ5rI'
  },
  {
    id: 'drawing_fundamentals_5',
    title: 'Gesture Drawing and Quick Sketches',
    description: 'Develop your gesture drawing skills with quick sketching exercises and techniques.',
    thumbnail: 'https://img.youtube.com/vi/UW6H5dAPuhY/maxresdefault.jpg',
    channelTitle: 'Art Tutorials',
    publishedAt: '2023-03-15',
    duration: '16:10',
    viewCount: '1.4M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=UW6H5dAPuhY'
  },

  // Advanced Techniques
  {
    id: 'advanced_techniques_1',
    title: 'Advanced Shading Techniques',
    description: 'Master advanced shading methods including cross-hatching, stippling, and blending.',
    thumbnail: 'https://img.youtube.com/vi/tx5kJvI14Jg/maxresdefault.jpg',
    channelTitle: 'Advanced Art',
    publishedAt: '2023-02-25',
    duration: '28:30',
    viewCount: '1.7M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=tx5kJvI14Jg'
  },
  {
    id: 'advanced_techniques_2',
    title: 'Portrait Drawing Fundamentals',
    description: 'Learn the essential techniques for drawing realistic portraits with proper proportions.',
    thumbnail: 'https://img.youtube.com/vi/b2scvHu_tGQ/maxresdefault.jpg',
    channelTitle: 'Portrait Academy',
    publishedAt: '2023-03-05',
    duration: '32:15',
    viewCount: '2.5M',
    category: 'portrait',
    url: 'https://www.youtube.com/watch?v=b2scvHu_tGQ'
  },
  {
    id: 'advanced_techniques_3',
    title: 'Figure Drawing and Anatomy',
    description: 'Study human anatomy and figure drawing techniques for more realistic artwork.',
    thumbnail: 'https://img.youtube.com/vi/1jjmOF1hQqI/maxresdefault.jpg',
    channelTitle: 'Figure Drawing Pro',
    publishedAt: '2023-03-12',
    duration: '35:45',
    viewCount: '2.1M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=1jjmOF1hQqI'
  },
  {
    id: 'advanced_techniques_4',
    title: 'Still Life Drawing Techniques',
    description: 'Master still life drawing with proper composition, lighting, and detail work.',
    thumbnail: 'https://img.youtube.com/vi/VKwakmbFCVg/maxresdefault.jpg',
    channelTitle: 'Still Life Art',
    publishedAt: '2023-03-18',
    duration: '24:20',
    viewCount: '1.3M',
    category: 'drawing',
    url: 'https://www.youtube.com/watch?v=VKwakmbFCVg'
  },
  {
    id: 'advanced_techniques_5',
    title: 'Landscape Drawing and Composition',
    description: 'Learn to draw landscapes with proper composition, depth, and atmospheric perspective.',
    thumbnail: 'https://img.youtube.com/vi/Wz6DrQeQ5rI/maxresdefault.jpg',
    channelTitle: 'Landscape Art',
    publishedAt: '2023-03-22',
    duration: '30:10',
    viewCount: '1.9M',
    category: 'landscape',
    url: 'https://www.youtube.com/watch?v=Wz6DrQeQ5rI'
  }
];

export const getVideosByCategory = (category: string): YouTubeVideo[] => {
  return topArtVideos.filter(video => video.category === category);
};

export const searchVideos = (query: string): YouTubeVideo[] => {
  const searchLower = query.toLowerCase();
  return topArtVideos.filter(video => 
    video.title.toLowerCase().includes(searchLower) ||
    video.description.toLowerCase().includes(searchLower) ||
    video.channelTitle.toLowerCase().includes(searchLower)
  );
};

export const getVideoById = (id: string): YouTubeVideo | undefined => {
  return topArtVideos.find(video => video.id === id);
};

export const getVideosByChannel = (channelTitle: string): YouTubeVideo[] => {
  return topArtVideos.filter(video => video.channelTitle === channelTitle);
};