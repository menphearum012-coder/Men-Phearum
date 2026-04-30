/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Search, User, LogOut, Bell } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import VideoPlayer from "./components/VideoPlayer";
import { auth, db } from "./lib/firebase";
import { onAuthStateChanged, signInAnonymously, signOut } from "firebase/auth";

// Mock Data
const HERO_MOVIE = {
  title: "ASTRAL VOYAGE",
  description: "Beyond the edge of space, one crew discovers a secret that could rewrite the laws of physics. An immersive journey through the cosmos starring Oscar winner Elena Vance.",
  trailerUrl: "https://storage.googleapis.com/shaka-demo-assets/sintel/dash.mpd", // Using dash manifest for demo
  bannerUrl: "https://images.unsplash.com/photo-1541410965313-d53b3c16ef17?q=80&w=2000&auto=format&fit=crop",
};

const TRENDING_MOVIES = [
  { id: "1", title: "Eternal Echoes", thumbnailUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600", category: "Sci-Fi" },
  { id: "2", title: "Neon Nights", thumbnailUrl: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=600", category: "Thriller" },
  { id: "3", title: "Midnight City", thumbnailUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=600", category: "Action" },
  { id: "4", title: "The Last Frontier", thumbnailUrl: "https://images.unsplash.com/photo-1581553645484-90f7797e937d?q=80&w=600", category: "Adventure" },
  { id: "5", title: "Silent Shadows", thumbnailUrl: "https://images.unsplash.com/photo-1512149177596-f817c7ef3d4c?q=80&w=600", category: "Drama" },
];

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activePlayer, setActivePlayer] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogin = async () => {
    try {
      await signInAnonymously(auth);
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-red-600 text-6xl font-bold tracking-tighter"
        >
          CINESTREAM
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-red-500/30">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 md:px-16 py-4 flex items-center justify-between ${
          scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/5" : "bg-transparent"
        }`}
      >
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold text-red-600 tracking-tighter">CINESTREAM</h1>
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">TV Shows</a>
            <a href="#" className="hover:text-white transition-colors">Movies</a>
            <a href="#" className="hover:text-white transition-colors">New & Popular</a>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Search size={20} className="text-gray-400 cursor-pointer hover:text-white" />
          <Bell size={20} className="text-gray-400 cursor-pointer hover:text-white" />
          {user ? (
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-red-600 to-purple-600" />
              <button onClick={() => signOut(auth)} className="text-gray-400 hover:text-white">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="px-4 py-2 bg-red-600 rounded text-sm font-bold hover:bg-red-700 transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {!activePlayer ? (
          <>
            <Hero movie={HERO_MOVIE} />
            <div className="-mt-32 relative z-20 space-y-8 pb-20">
              <Carousel title="Trending Now" movies={TRENDING_MOVIES} />
              <Carousel title="Personalized for You" movies={TRENDING_MOVIES.slice().reverse()} />
              <Carousel title="Action Blockbusters" movies={TRENDING_MOVIES.slice(2, 5)} />
            </div>
          </>
        ) : (
          <div className="pt-24 px-6 md:px-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">Watching: Astral Voyage</h2>
              <button 
                onClick={() => setActivePlayer(false)}
                className="text-gray-400 hover:text-white"
              >
                Close Player
              </button>
            </div>
            <VideoPlayer 
              manifestUrl={HERO_MOVIE.trailerUrl} 
              licenseServerUrl="https://cwip-shaka-proxy.appspot.com/proxy"
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-6 md:px-16 py-12 border-top border-white/5 text-gray-500 text-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-2">
            <p>Audio and Subtitles</p>
            <p>Media Center</p>
            <p>Privacy</p>
            <p>Contact Us</p>
          </div>
          <div className="space-y-2">
            <p>Audio Description</p>
            <p>Investor Relations</p>
            <p>Legal Notices</p>
          </div>
          <div className="space-y-2">
            <p>Help Center</p>
            <p>Jobs</p>
            <p>Cookie Preferences</p>
          </div>
          <div className="space-y-2">
            <p>Gift Cards</p>
            <p>Terms of Use</p>
            <p>Corporate Information</p>
          </div>
        </div>
        <p>© 2026 CineStream Premium Inc.</p>
      </footer>

      {/* Play Button Trigger (Floating for demo) */}
      {!activePlayer && (
        <button 
          onClick={() => setActivePlayer(true)}
          className="hidden" // Just a reference
        />
      )}
    </div>
  );
}
