# 🎨 Art Verse - Creative Community for Artists

A modern, minimalistic social learning platform for artists to share their thoughts, follow others, and explore curated art-learning resources.

![Art Verse](https://img.shields.io/badge/Art%20Verse-Creative%20Community-blue?style=for-the-badge&logo=artstation)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![Firebase](https://img.shields.io/badge/Firebase-12.4-orange?style=for-the-badge&logo=firebase)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)

## ✨ Features

### 🎯 **Core Features**
- **Social Platform**: Share posts, follow artists, build community
- **Real-time Chat**: Connect with other artists through messaging
- **Learning Hub**: Curated YouTube art tutorials and resources
- **Search & Discovery**: Find artists and content easily
- **Mobile Responsive**: Perfect experience on all devices

### 🔐 **Authentication**
- **Email/Password**: Traditional signup and login
- **Google OAuth**: Quick sign-in with Google
- **Profile Setup**: Customize your artist profile
- **Account Management**: Update profile, logout, delete account

### 📱 **User Experience**
- **Modern UI**: Clean, minimalistic design
- **Smooth Animations**: Framer Motion powered transitions
- **Real-time Updates**: Live notifications and chat
- **Mobile-First**: Optimized for mobile devices

## 🚀 Live Demo

🌐 **Live Site**: [Deploy to Vercel](#deployment)

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/artverse.git
   cd artverse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env.local file
   cp .env.local.example .env.local
   ```

4. **Configure Firebase**
   - Create a Firebase project
   - Enable Authentication and Firestore
   - Add your Firebase config to `.env.local`

5. **Run the development server**
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## 🚀 Deployment

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy automatically!

### Option 2: Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login and deploy
firebase login
firebase init hosting
firebase deploy
```

### Option 3: Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Deploy automatically

## 📱 Pages & Features

### 🏠 **Core Pages**
- **Splash Screen**: Animated landing page
- **Home**: Login/signup options
- **Feed**: Main social feed with posts
- **Profile**: User profiles with posts
- **Search**: Find users and posts
- **Learn**: Curated art tutorials
- **Chat**: Real-time messaging
- **Notifications**: Activity updates

### 🔧 **Settings Pages**
- **About Us**: Company information
- **Terms of Service**: Legal terms
- **Privacy Policy**: Data protection
- **Logout**: Secure logout
- **Delete Account**: Account deletion

## 🎨 Design Features

- **Modern UI**: Clean, minimalistic design
- **Responsive**: Mobile-first approach
- **Animations**: Smooth transitions with Framer Motion
- **Icons**: Beautiful Lucide React icons
- **Typography**: Clean, readable fonts
- **Colors**: Professional gray-white theme

## 🔐 Security Features

- **Firebase Authentication**: Secure user management
- **Data Validation**: Input sanitization
- **HTTPS**: Secure connections
- **Privacy Controls**: User data protection
- **Account Security**: Secure logout and deletion

## 📊 Performance

- **Static Generation**: Fast page loads
- **Image Optimization**: Optimized images
- **Code Splitting**: Efficient bundle sizes
- **CDN**: Global content delivery
- **Caching**: Smart data caching

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Nikith Padmanabhuni**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- **Firebase** for backend services
- **Next.js** for the amazing framework
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for beautiful icons

## 📞 Support

If you have any questions or need help, please:
1. Open an issue on GitHub
2. Contact the author
3. Check the documentation

---

⭐ **Star this repository if you found it helpful!**