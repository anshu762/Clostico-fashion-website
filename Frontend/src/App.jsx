import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn, SignIn, SignUp } from '@clerk/clerk-react';

import Layout from './components/Layout/Layout.jsx';
import HomePage from './Pages/HomePage.jsx';
import TryOn from './components/custom-components/home/TryOn.jsx';
import Stylist from './components/custom-components/home/Stylist.jsx';
import Wardrobe from './components/custom-components/home/Wardrobe.jsx';
import Community from './components/custom-components/home/Community.jsx';
import About from './components/custom-components/home/About.jsx';
import ProfilePage from './components/custom-components/home/ProfilePage.jsx';
import AIStylistPage from './Pages/AIStylistPage.jsx';
import WardrobePage from './Pages/WardrobePage.jsx';
import CommunityPage from './Pages/CommunityPage.jsx'; // Add this import
import AIVirtualTryOnPage from './Pages/AIVirtualTryOnPage.jsx';

const App = () => {
  return (
    <Layout>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/tryon" element={<AIVirtualTryOnPage />} />
        <Route path="/stylist" element={<AIStylistPage />} />
        <Route path="/wardrobe" element={<WardrobePage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/about" element={<About />} />

        {/* Clerk Sign In - stay on localhost */}
        <Route
          path="/sign-in/*"
          element={
            <div className="min-h-[80vh] flex items-center justify-center bg-[#0A0A0A] pt-20 pb-10">
              <SignIn
                routing="path"
                path="/sign-in"
                signUpUrl="/sign-up"
                afterSignInUrl="/profile"
              />
            </div>
          }
        />

        {/* Clerk Sign Up - stay on localhost */}
        <Route
          path="/sign-up/*"
          element={
            <div className="min-h-[80vh] flex items-center justify-center bg-[#0A0A0A] pt-20 pb-10">
              <SignUp
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
                afterSignUpUrl="/profile"
              />
            </div>
          }
        />

        {/* Protected profile route */}
        <Route
          path="/profile"
          element={
            <>
              <SignedIn>
                <ProfilePage />
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            </>
          }
        />
      </Routes>
    </Layout>
  );
};

export default App;
