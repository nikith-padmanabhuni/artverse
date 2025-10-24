'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, FileText, Shield, AlertTriangle, Users, Globe } from 'lucide-react';

export default function TermsPage() {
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
            <h1 className="text-xl font-bold text-gray-800">Terms and Conditions</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
          <p className="text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl p-8 shadow-sm space-y-8"
        >
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Globe className="w-6 h-6 mr-2 text-blue-500" />
              1. Introduction
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Welcome to Art Verse! These Terms and Conditions ("Terms") govern your use of our platform. 
              By accessing or using Art Verse, you agree to be bound by these Terms. If you disagree with 
              any part of these terms, you may not access the service.
            </p>
          </section>

          {/* Acceptance */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="w-6 h-6 mr-2 text-green-500" />
              2. Acceptance of Terms
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              By creating an account or using our services, you acknowledge that you have read, understood, 
              and agree to be bound by these Terms and our Privacy Policy.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>You must be at least 13 years old to use our service</li>
              <li>You are responsible for maintaining the confidentiality of your account</li>
              <li>You agree to provide accurate and complete information</li>
            </ul>
          </section>

          {/* User Conduct */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Users className="w-6 h-6 mr-2 text-purple-500" />
              3. User Conduct
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              When using Art Verse, you agree to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-green-600 mb-2">✅ Do's</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Share original artwork and content</li>
                  <li>Respect other community members</li>
                  <li>Provide constructive feedback</li>
                  <li>Follow copyright and intellectual property laws</li>
                  <li>Report inappropriate content</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-600 mb-2">❌ Don'ts</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Post offensive or inappropriate content</li>
                  <li>Spam or harass other users</li>
                  <li>Violate intellectual property rights</li>
                  <li>Share false or misleading information</li>
                  <li>Use the platform for illegal activities</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Content Ownership */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-orange-500" />
              4. Content Ownership
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You retain ownership of all content you post on Art Verse. However, by posting content, 
              you grant us a non-exclusive, royalty-free license to use, display, and distribute your 
              content on our platform.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-800 font-medium">
                <strong>Important:</strong> You are responsible for ensuring you have the right to 
                post any content you share. Do not post copyrighted material without permission.
              </p>
            </div>
          </section>

          {/* Privacy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="w-6 h-6 mr-2 text-indigo-500" />
              5. Privacy and Data
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Your privacy is important to us. Please review our Privacy Policy to understand how we 
              collect, use, and protect your information. We use industry-standard security measures 
              to protect your data.
            </p>
          </section>

          {/* Prohibited Uses */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <AlertTriangle className="w-6 h-6 mr-2 text-red-500" />
              6. Prohibited Uses
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You may not use Art Verse for any unlawful purpose or to solicit others to perform unlawful acts. 
              Prohibited activities include:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Violating any laws or regulations</li>
              <li>Transmitting viruses or malicious code</li>
              <li>Attempting to gain unauthorized access to our systems</li>
              <li>Interfering with the proper functioning of the platform</li>
              <li>Creating fake accounts or impersonating others</li>
            </ul>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Account Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We reserve the right to terminate or suspend your account at any time for violations of 
              these Terms. You may also delete your account at any time through your profile settings.
            </p>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-yellow-800">
                <strong>Note:</strong> Account deletion is permanent and cannot be undone. 
                All your content will be removed from our platform.
              </p>
            </div>
          </section>

          {/* Disclaimers */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Disclaimers</h2>
            <p className="text-gray-700 leading-relaxed">
              Art Verse is provided "as is" without warranties of any kind. We do not guarantee that 
              the service will be uninterrupted or error-free. We are not responsible for the content 
              posted by users or any damages resulting from the use of our platform.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify users of any 
              significant changes via email or through the platform. Continued use of the service 
              after changes constitutes acceptance of the new Terms.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about these Terms, please contact us through our 
              <button 
                onClick={() => router.push('/contact')}
                className="text-blue-600 hover:text-blue-800 underline"
              >
                contact page
              </button>.
            </p>
          </section>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8"
        >
          <button
            onClick={() => router.push('/feed')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
          >
            Back to Art Verse
          </button>
        </motion.div>
      </div>
    </div>
  );
}