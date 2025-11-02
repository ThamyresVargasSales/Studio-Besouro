import { motion } from "motion/react";

interface Artwork {
  id: string;
  title: string;
  artist: string;
  category: string;
  imageUrl: string;
  description: string;
}

interface ArtworkGridProps {
  artworks: Artwork[];
  onArtworkClick: (artwork: Artwork) => void;
  onArtistClick: (artistName: string) => void;
}

export function ArtworkGrid({ artworks, onArtworkClick, onArtistClick }: ArtworkGridProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
    >
      {artworks.map((artwork, index) => (
        <motion.div
          key={artwork.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
          whileHover={{ y: -10, scale: 1.02 }}
          className="group cursor-pointer"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-lime-100">
            <div className="relative aspect-square overflow-hidden">
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onClick={() => onArtworkClick(artwork)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <motion.div
                className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-sm font-medium truncate">{artwork.title}</h3>
              </motion.div>
            </div>
            
            <div className="p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-1 truncate">
                {artwork.title}
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onArtistClick(artwork.artist);
                }}
                className="text-lime-600 hover:text-lime-700 transition-colors duration-200 text-sm truncate block"
              >
                por {artwork.artist}
              </button>
              <p className="text-gray-600 text-xs mt-2 line-clamp-2">
                {artwork.description}
              </p>
              
              <div className="flex justify-between items-center mt-3">
                <span className="inline-block bg-gradient-to-r from-lime-100 to-lime-200 text-lime-700 text-xs px-3 py-1 rounded-full">
                  {artwork.category}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onArtworkClick(artwork)}
                  className="text-purple-600 hover:text-purple-700 transition-colors duration-200"
                >
                  <span className="text-lg">👁️</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}