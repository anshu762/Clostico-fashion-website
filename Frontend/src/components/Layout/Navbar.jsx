import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Try-On', path: '/tryon' },
  { name: 'Stylist', path: '/stylist' },
  { name: 'Wardrobe', path: '/wardrobe' },
  { name: 'Community', path: '/community' },
  { name: 'About', path: '/about' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navClass = ({ isActive }) =>
    `font-montserrat text-sm md:text-base transition-colors duration-300 ${
      isActive ? 'text-[#FF10F0]' : 'text-gray-300 hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-[#050505]/95 backdrop-blur-md shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-[#FF10F0] text-2xl">✦</span>
          <Link
            to="/"
            className="font-playfair text-xl md:text-2xl font-black tracking-[0.2em] text-white"
          >
            CLOSTICO
          </Link>
        </div>

        {/* Desktop Nav + Auth */}
        <div className="hidden lg:flex items-center gap-8">
          {/* Main links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={navClass} end={link.path === '/'}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Auth / Profile section */}
          <div className="flex items-center gap-4">
            <SignedOut>
              <Link
                to="/sign-in"
                className="font-montserrat text-sm md:text-base text-white/80 hover:text-white transition-colors duration-300"
              >
                Sign in
              </Link>
            </SignedOut>

            <SignedIn>
              <Link
                to="/profile"
                className="font-montserrat text-sm md:text-base text-[#FF10F0] hover:text-[#00F0FF] transition-colors duration-300"
              >
                My Profile
              </Link>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: 'w-8 h-8',
                  },
                }}
                afterSignOutUrl="/"
              />
            </SignedIn>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 text-white border border-white/10"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="lg:hidden bg-[#050505]/95 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `font-montserrat text-sm py-1 ${
                      isActive ? 'text-[#FF10F0]' : 'text-gray-300 hover:text-white'
                    }`
                  }
                  end={link.path === '/'}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile auth section */}
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
              <SignedOut>
                <Link
                  to="/sign-in"
                  className="font-montserrat text-sm text-white/80 hover:text-white"
                >
                  Sign in
                </Link>
              </SignedOut>

              <SignedIn>
                <div className="flex items-center gap-3">
                  <Link
                    to="/profile"
                    className="font-montserrat text-sm text-[#FF10F0] hover:text-[#00F0FF]"
                  >
                    My Profile
                  </Link>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: 'w-8 h-8',
                      },
                    }}
                    afterSignOutUrl="/"
                  />
                </div>
              </SignedIn>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
