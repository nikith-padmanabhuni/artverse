'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Users, Target, Heart, Award, Globe, Palette, BookOpen, MessageSquare } from 'lucide-react';

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <button
              onClick={() => router.back()}
              className="mr-4 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">About Art Verse</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl font-bold text-white">AV</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Art Verse</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A modern, minimalistic social learning platform designed specifically for artists to share their creative journey, learn new techniques, and connect with a vibrant community of fellow creators.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl p-8 shadow-sm mb-8"
        >
          <div className="flex items-center mb-6">
            <Target className="w-8 h-8 text-blue-500 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            Art Verse was created to bridge the gap between learning and community in the art world. We believe that every artist, regardless of skill level, deserves access to high-quality educational content and a supportive community that encourages growth and creativity.
          </p>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Users className="w-8 h-8 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Community</h3>
            <p className="text-gray-600">
              Connect with artists worldwide, share your work, and get feedback from a supportive community.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <BookOpen className="w-8 h-8 text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Learning</h3>
            <p className="text-gray-600">
              Access curated tutorials and learning resources from top art educators and professionals.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Heart className="w-8 h-8 text-red-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Inspiration</h3>
            <p className="text-gray-600">
              Discover new techniques, styles, and artistic approaches to fuel your creative journey.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Palette className="w-8 h-8 text-orange-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Creative Tools</h3>
            <p className="text-gray-600">
              Access digital art tools, color palettes, and creative resources to enhance your artwork.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <MessageSquare className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Collaboration</h3>
            <p className="text-gray-600">
              Collaborate with other artists, share ideas, and work together on creative projects.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Award className="w-8 h-8 text-yellow-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Recognition</h3>
            <p className="text-gray-600">
              Showcase your work, participate in challenges, and get recognized for your artistic achievements.
            </p>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Accessibility</h3>
              <p className="text-gray-700">
                Art education should be accessible to everyone, regardless of background or experience level.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality</h3>
              <p className="text-gray-700">
                We curate only the highest quality educational content and maintain a supportive community environment.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-700">
                We embrace new technologies and methods to enhance the learning experience for artists.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Community</h3>
              <p className="text-gray-700">
                We believe in the power of community to inspire, motivate, and support artistic growth.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-white rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Meet the Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg font-bold text-white">NP</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Nikith Padmanabhuni</h3>
                <p className="text-blue-600 font-medium">Founder & Lead Developer</p>
                <p className="text-gray-600 mt-2">
                  Passionate about creating technology that brings artists together and makes learning accessible to everyone.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="bg-white rounded-2xl p-8 shadow-sm text-center"
        >
          <Globe className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions, suggestions, or want to collaborate? We'd love to hear from you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/contact')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
            >
              Contact Us
            </button>
            <button
              onClick={() => router.push('/feed')}
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Join the Community
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}