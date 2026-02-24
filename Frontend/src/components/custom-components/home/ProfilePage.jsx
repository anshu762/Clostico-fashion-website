import React, { useEffect, useState } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const ProfilePage = () => {
  const { getToken } = useAuth();
  const { user } = useUser();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState(null);

  const [preferences, setPreferences] = useState({
    styleVibe: 'casual',
    colorsLoved: '',
    colorsAvoid: '',
    topSize: '',
    bottomSize: '',
    shoeSize: '',
    budgetRange: '',
  });

  // Fetch profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError('');

        const token = await getToken();
        const res = await fetch(`${API_BASE}/api/profile/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`Failed to load profile: ${res.status}`);
        }

        const data = await res.json();
        setProfile(data);

        setPreferences({
          styleVibe: data?.preferences?.styleVibe || 'casual',
          colorsLoved: (data?.preferences?.colorsLoved || []).join(', '),
          colorsAvoid: (data?.preferences?.colorsAvoid || []).join(', '),
          topSize: data?.preferences?.sizes?.top || '',
          bottomSize: data?.preferences?.sizes?.bottom || '',
          shoeSize: data?.preferences?.sizes?.shoe || '',
          budgetRange: data?.preferences?.budgetRange || '',
        });
      } catch (err) {
        console.error(err);
        setError('Failed to load profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [getToken]);

  const handleChange = (field) => (e) => {
    setPreferences((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');

      const token = await getToken();

      const body = {
        preferences: {
          styleVibe: preferences.styleVibe,
          colorsLoved: preferences.colorsLoved
            .split(',')
            .map((c) => c.trim())
            .filter((c) => c),
          colorsAvoid: preferences.colorsAvoid
            .split(',')
            .map((c) => c.trim())
            .filter((c) => c),
          sizes: {
            top: preferences.topSize,
            bottom: preferences.bottomSize,
            shoe: preferences.shoeSize,
          },
          budgetRange: preferences.budgetRange,
        },
      };

      const res = await fetch(`${API_BASE}/api/profile/preferences`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        throw new Error(`Failed to save preferences: ${res.status}`);
      }

      const data = await res.json();
      setProfile(data);
    } catch (err) {
      console.error(err);
      setError('Failed to save preferences. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-[#0A0A0A]">
        <p className="text-gray-400 font-montserrat">Loading your style profile...</p>
      </section>
    );
  }

  return (
    <section className="relative py-20 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#0A0A0A] via-[#2C2C2C] to-[#0A0A0A]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          {user?.imageUrl && (
            <img
              src={user.imageUrl}
              alt="Avatar"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#D4AF37]/60 shadow-lg"
            />
          )}
          <div>
            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-1">
              My Style Profile
            </h1>
            <p className="font-montserrat text-sm md:text-base text-gray-400">
              Signed in as{' '}
              <span className="text-[#FF10F0]">
                {user?.primaryEmailAddress?.emailAddress || user?.username}
              </span>
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/40 px-4 py-3">
            <p className="text-xs md:text-sm text-red-200 font-montserrat">
              {error}
            </p>
          </div>
        )}

        {/* Preferences form */}
        <form
          onSubmit={handleSave}
          className="bg-[#111111]/80 border border-[#D4AF37]/30 rounded-2xl p-5 md:p-8 shadow-[0_0_30px_rgba(0,0,0,0.5)] space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Style vibe */}
            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Style vibe
              </label>
              <select
                value={preferences.styleVibe}
                onChange={handleChange('styleVibe')}
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              >
                <option value="casual">Casual</option>
                <option value="minimal">Minimal</option>
                <option value="street">Street</option>
                <option value="luxury">Luxury</option>
                <option value="boho">Boho</option>
                <option value="formal">Formal</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Budget range
              </label>
              <select
                value={preferences.budgetRange}
                onChange={handleChange('budgetRange')}
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              >
                <option value="">Select</option>
                <option value="₹">₹ (budget-friendly)</option>
                <option value="₹₹">₹₹ (mid-range)</option>
                <option value="₹₹₹">₹₹₹ (premium)</option>
              </select>
            </div>
          </div>

          {/* Colors */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Colors you love
              </label>
              <input
                type="text"
                value={preferences.colorsLoved}
                onChange={handleChange('colorsLoved')}
                placeholder="e.g. black, gold, emerald"
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat placeholder:text-gray-500 focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              />
              <p className="mt-1 text-[11px] text-gray-500 font-montserrat">
                Separate colors with commas.
              </p>
            </div>

            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Colors to avoid
              </label>
              <input
                type="text"
                value={preferences.colorsAvoid}
                onChange={handleChange('colorsAvoid')}
                placeholder="e.g. neon green, bright orange"
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat placeholder:text-gray-500 focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              />
            </div>
          </div>

          {/* Sizes */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Top size
              </label>
              <input
                type="text"
                value={preferences.topSize}
                onChange={handleChange('topSize')}
                placeholder="e.g. S, M, L or 38"
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat placeholder:text-gray-500 focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Bottom size
              </label>
              <input
                type="text"
                value={preferences.bottomSize}
                onChange={handleChange('bottomSize')}
                placeholder="e.g. 30, 32, 34"
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat placeholder:text-gray-500 focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-montserrat text-gray-300 mb-2">
                Shoe size
              </label>
              <input
                type="text"
                value={preferences.shoeSize}
                onChange={handleChange('shoeSize')}
                placeholder="e.g. 7, 8, 9"
                className="w-full bg-[#1F1F1F] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-sm text-white font-montserrat placeholder:text-gray-500 focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20"
              />
            </div>
          </div>

          {/* Save button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 md:px-8 py-2.5 md:py-3 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] text-white font-montserrat text-sm md:text-base font-semibold shadow-lg shadow-[#FF10F0]/40 disabled:opacity-60 disabled:cursor-not-allowed transition-transform duration-200 hover:scale-105"
            >
              {saving ? 'Saving...' : 'Save preferences'}
            </button>
          </div>
        </form>

        {/* Optionally show debug info */}
        {profile && (
          <div className="mt-6 text-xs text-gray-500 font-montserrat">
            Last updated:{' '}
            {profile.updatedAt
              ? new Date(profile.updatedAt).toLocaleString()
              : 'just now'}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProfilePage;
