# Art Verse - Creative Community for Artists

A modern, minimalistic, social learning platform for artists to share their thoughts, follow others, and explore curated art-learning resources.

## Features

- 🎨 **Social Feed**: Share your artistic journey with the community
- 👥 **User Profiles**: Create and customize your artist profile
- 📚 **Learning Hub**: Access curated YouTube art tutorials
- 🔔 **Notifications**: Stay updated with community interactions
- 🔐 **Authentication**: Secure login with Firebase Auth
- 📱 **Responsive Design**: Mobile-first, modern UI

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Cloud Messaging)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd artverse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Authentication (Email/Password, Google)
   - Enable Firestore Database
   - Enable Cloud Messaging (optional)
   - Copy your Firebase config to `src/lib/firebase.ts`

4. **Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── feed/              # Main feed page
│   ├── learn/             # Learning hub
│   ├── profile/           # User profile
│   ├── notifications/     # Notifications
│   └── [static-pages]/    # About, Contact, Terms, Privacy
├── components/            # Reusable components
├── contexts/              # React contexts (Auth)
├── lib/                   # Utilities and Firebase config
└── types/                 # TypeScript type definitions
```

## Firebase Collections

### Users
```typescript
/users/{uid}
- name: string
- username: string
- email: string
- profileImageURL?: string
- bio?: string
- followers: number
- following: number
- createdAt: Date
```

### Posts
```typescript
/posts/{postId}
- userId: string
- content: string
- timestamp: Date
- likes: number
- commentsCount: number
```

### Notifications
```typescript
/notifications/{notificationId}
- userId: string
- type: 'follow' | 'like' | 'comment'
- fromUserId: string
- message: string
- timestamp: Date
- isRead: boolean
```

### Learning Videos
```typescript
/learningVideos/{videoId}
- title: string
- url: string
- thumbnail: string
- category: string
- description: string
```

## Features Overview

### 1. Splash Screen
- Animated logo and branding
- 2-3 second display with smooth transitions
- Automatic redirect to home page

### 2. Authentication
- Email/Password registration and login
- Google OAuth integration
- User profile creation on first signup
- Secure session management

### 3. Main Feed
- Real-time posts from followed users
- Create new posts with text content
- Like and comment interactions
- Responsive post cards with user info

### 4. User Profiles
- Customizable profile information
- Follow/unfollow functionality
- User's posts display
- Follower/following counts

### 5. Learning Hub
- Curated YouTube video tutorials
- Category-based filtering
- Search functionality
- In-page video player modal
- Save videos for later

### 6. Notifications
- Real-time notification system
- Like, comment, and follow notifications
- Mark as read functionality
- Notification history

### 7. Static Pages
- About page with mission and features
- Contact form with Firebase storage
- Terms of Service
- Privacy Policy

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Build: `npm run build`
5. Deploy: `firebase deploy`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

- **Founder**: Nikith Padmanabhuni
- **Email**: contact@artverse.com
- **Website**: www.artverse.com

## Support

If you encounter any issues or have questions, please:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Contact us at support@artverse.com

---

Built with ❤️ for the art community