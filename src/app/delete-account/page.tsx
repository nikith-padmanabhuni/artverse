'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { deleteUser } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Trash2, AlertTriangle, CheckCircle, ArrowLeft, Shield, Database, Users, MessageSquare } from 'lucide-react';

export default function DeleteAccountPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showFinalConfirmation, setShowFinalConfirmation] = useState(false);
  const [confirmationText, setConfirmationText] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/home');
      return;
    }
  }, [user, loading, router]);

  const handleDeleteAccount = async () => {
    if (!user) return;
    
    setIsDeleting(true);
    try {
      // Delete user's posts
      const postsQuery = query(collection(db, 'posts'), where('userId', '==', user.uid));
      const postsSnapshot = await getDocs(postsQuery);
      const deletePostPromises = postsSnapshot.docs.map(postDoc => deleteDoc(postDoc.ref));
      await Promise.all(deletePostPromises);

      // Delete user's comments
      const commentsQuery = query(collection(db, 'comments'), where('userId', '==', user.uid));
      const commentsSnapshot = await getDocs(commentsQuery);
      const deleteCommentPromises = commentsSnapshot.docs.map(commentDoc => deleteDoc(commentDoc.ref));
      await Promise.all(deleteCommentPromises);

      // Delete user's notifications
      const notificationsQuery = query(collection(db, 'notifications'), where('userId', '==', user.uid));
      const notificationsSnapshot = await getDocs(notificationsQuery);
      const deleteNotificationPromises = notificationsSnapshot.docs.map(notificationDoc => deleteDoc(notificationDoc.ref));
      await Promise.all(deleteNotificationPromises);

      // Delete user's chats
      const chatsQuery = query(collection(db, 'chats'), where('participants', 'array-contains', user.uid));
      const chatsSnapshot = await getDocs(chatsQuery);
      const deleteChatPromises = chatsSnapshot.docs.map(chatDoc => deleteDoc(chatDoc.ref));
      await Promise.all(deleteChatPromises);

      // Delete user document
      await deleteDoc(doc(db, 'users', user.uid));

      // Delete Firebase Auth user
      if (auth.currentUser) {
        await deleteUser(auth.currentUser);
      }

      // Redirect to splash screen after successful deletion
      router.push('/');
    } catch (error) {
      console.error('Error deleting account:', error);
      alert('Error deleting account. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleConfirmDelete = () => {
    setShowConfirmation(true);
  };

  const handleFinalConfirm = () => {
    if (confirmationText === 'DELETE') {
      setShowFinalConfirmation(true);
    } else {
      alert('Please type "DELETE" exactly to confirm account deletion.');
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmation(false);
    setShowFinalConfirmation(false);
    setConfirmationText('');
    router.back();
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
          <div className="flex items-center py-4">
            <button
              onClick={() => router.back()}
              className="mr-4 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Delete Account</h1>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showConfirmation ? (
          /* Initial Warning */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-sm"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4 text-center">Delete Your Account</h1>
            <p className="text-gray-600 mb-8 text-center">
              This action cannot be undone. All your data will be permanently deleted.
            </p>

            <div className="bg-red-50 p-6 rounded-lg mb-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-2">What will be deleted:</h3>
                  <ul className="text-sm text-red-800 space-y-1">
                    <li>• All your posts and artwork</li>
                    <li>• All your comments and interactions</li>
                    <li>• Your profile and personal information</li>
                    <li>• All your chat messages and conversations</li>
                    <li>• Your learning progress and saved tutorials</li>
                    <li>• Your followers and following relationships</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg mb-6">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-1">Important Notice</h3>
                  <p className="text-sm text-yellow-800">
                    This action is permanent and cannot be reversed. Make sure you have backed up any 
                    important content before proceeding.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCancelDelete}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200"
              >
                I Understand, Continue
              </button>
            </div>
          </motion.div>
        ) : !showFinalConfirmation ? (
          /* Confirmation Step */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-sm"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4 text-center">Final Confirmation</h1>
            <p className="text-gray-600 mb-8 text-center">
              To confirm account deletion, please type <strong>"DELETE"</strong> in the box below.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type "DELETE" to confirm:
                </label>
                <input
                  type="text"
                  value={confirmationText}
                  onChange={(e) => setConfirmationText(e.target.value)}
                  placeholder="Type DELETE here"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900 placeholder-gray-500 bg-white"
                />
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-lg mb-6">
              <div className="flex items-start space-x-3">
                <Database className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-1">Data Deletion Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-red-800">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>Profile & Account Data</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Posts & Comments</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat Messages</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span>All Personal Data</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCancelDelete}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleFinalConfirm}
                disabled={confirmationText !== 'DELETE'}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Delete My Account
              </button>
            </div>
          </motion.div>
        ) : (
          /* Final Confirmation */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-sm text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Last Chance</h1>
            <p className="text-gray-600 mb-8">
              This is your final opportunity to cancel. Once you confirm, your account and all data will be permanently deleted.
            </p>

            <div className="bg-red-50 p-6 rounded-lg mb-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5" />
                <div className="text-left">
                  <h3 className="font-semibold text-red-900 mb-2">This action is IRREVERSIBLE</h3>
                  <p className="text-sm text-red-800">
                    All your posts, comments, messages, profile data, and account information will be permanently deleted. 
                    You will not be able to recover any of this data.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCancelDelete}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel - Keep My Account
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Deleting Account...</span>
                  </div>
                ) : (
                  'Yes, Delete My Account Forever'
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* Success Message (shown briefly after deletion) */}
        {isDeleting && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white rounded-2xl p-8 text-center max-w-md"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Account Deleted Successfully</h2>
              <p className="text-gray-600">Your account and all data have been permanently deleted. Redirecting to splash screen...</p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

