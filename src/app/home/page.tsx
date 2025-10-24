'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const { user, loading, firebaseUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log('Home page - loading:', loading, 'user:', user, 'firebaseUser:', firebaseUser);
    if (!loading && (user || firebaseUser)) {
      router.push('/feed');
    }
  }, [user, firebaseUser, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center"
            >
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                <span className="text-lg font-bold text-gray-600">AV</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Art Verse</h1>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to Art Verse
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            A creative community for artists to share their thoughts, follow others, 
            and explore curated art-learning resources.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Login
              </motion.button>
            </Link>
            <Link href="/auth/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-800 px-8 py-4 rounded-2xl text-lg font-semibold border-2 border-gray-300 hover:border-gray-400 transition-colors"
              >
                Sign Up
              </motion.button>
            </Link>
          </div>
          
          {/* Debug link - remove in production */}
          <div className="mt-8 text-center">
            <Link href="/debug" className="text-sm text-gray-500 hover:text-gray-700">
              Debug Authentication
            </Link>
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Share Your Art</h3>
            <p className="text-gray-600">Post your thoughts, progress, and artistic journey with the community.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect & Follow</h3>
            <p className="text-gray-600">Follow other artists and build meaningful connections in the art community.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Learn & Grow</h3>
            <p className="text-gray-600">Access curated YouTube art tutorials and learning resources.</p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-2">
                <span className="text-sm font-bold text-gray-600">AV</span>
              </div>
              <span className="text-gray-600">© 2024 Art Verse</span>
            </div>
            <div className="flex space-x-6">
              <Link href="/about" className="text-gray-600 hover:text-gray-800">About</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contact</Link>
              <Link href="/terms" className="text-gray-600 hover:text-gray-800">Terms</Link>
              <Link href="/privacy" className="text-gray-600 hover:text-gray-800">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
