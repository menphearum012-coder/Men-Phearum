/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

interface Movie {
  id: string;
  title: string;
  thumbnailUrl: string;
  category?: string;
}

interface CarouselProps {
  title: string;
  movies: Movie[];
}

export default function Carousel({ title, movies }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-8">
      <div className="flex items-center justify-between px-6 md:px-16 mb-4">
        <h2 className="text-2xl font-semibold text-white/90">{title}</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-16 no-scrollbar"
      >
        {movies.map((movie) => (
          <motion.div
            key={movie.id}
            whileHover={{ scale: 1.05, y: -5 }}
            className="flex-none w-48 md:w-64 aspect-[2/3] relative rounded-lg overflow-hidden cursor-pointer"
          >
            <img 
              src={movie.thumbnailUrl} 
              alt={movie.title}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
              <p className="text-white font-medium text-sm truncate">{movie.title}</p>
              {movie.category && (
                <p className="text-white/60 text-xs mt-1">{movie.category}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
