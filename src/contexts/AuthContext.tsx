'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  firebaseUser: null,
  loading: true,
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('Auth state changed:', firebaseUser);
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        try {
          // Fetch user data from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          console.log('User doc exists:', userDoc.exists());
          if (userDoc.exists()) {
            const userData = userDoc.data();
            console.log('User data:', userData);
            setUser({
              uid: firebaseUser.uid,
              name: userData.name,
              username: userData.username,
              email: userData.email,
              profileImageURL: userData.profileImageURL,
              bio: userData.bio,
              followers: userData.followers || 0,
              following: userData.following || 0,
              createdAt: userData.createdAt?.toDate() || new Date(),
            });
          } else {
            // Check if this is a new Google user who needs bio setup
            const isNewGoogleUser = firebaseUser.providerData.some(provider => 
              provider.providerId === 'google.com'
            );
            
            if (isNewGoogleUser) {
              // Redirect to bio setup for new Google users
              window.location.href = '/setup-bio';
              return;
            }
            
            // If user doc doesn't exist, create a basic user object
            setUser({
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'User',
              username: firebaseUser.displayName?.toLowerCase().replace(/\s+/g, '') || 'user',
              email: firebaseUser.email || '',
              profileImageURL: firebaseUser.photoURL || undefined,
              bio: '',
              followers: 0,
              following: 0,
              createdAt: new Date(),
            });
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          // Create a basic user object if there's an error
          setUser({
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            username: firebaseUser.displayName?.toLowerCase().replace(/\s+/g, '') || 'user',
            email: firebaseUser.email || '',
            profileImageURL: firebaseUser.photoURL || undefined,
            bio: '',
            followers: 0,
            following: 0,
            createdAt: new Date(),
          });
        }
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
