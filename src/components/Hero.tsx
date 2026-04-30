/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Play, Info } from "lucide-react";

interface HeroProps {
  movie: {
    title: string;
    description: string;
    trailerUrl: string;
    bannerUrl: string;
  };
}

export default function Hero({ movie }: HeroProps) {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden flex items-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover brightness-[0.4]"
          src={movie.trailerUrl}
          referrerPolicy="no-referrer"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-16 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tighter">
            {movie.title}
          </h1>
          <p className="text-lg text-gray-300 mb-8 line-clamp-3 font-light leading-relaxed">
            {movie.description}
          </p>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors">
              <Play className="fill-current" size={20} />
              Play
            </button>
            <button className="flex items-center gap-2 bg-white/20 text-white px-8 py-3 rounded-md font-semibold backdrop-blur-md hover:bg-white/30 transition-colors">
              <Info size={20} />
              More Info
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
