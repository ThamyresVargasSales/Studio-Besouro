import { motion } from "motion/react";
import { ArrowLeft, MapPin, Calendar, Award } from "lucide-react";
import { Button } from "./ui/button";

interface Artist {
  name: string;
  bio: string;
  backgroundImage: string;
  artworks: Array<{
    id: string;
    title: string;
    artist: string;
    category: string;
    imageUrl: string;
    description: string;
  }>;
}

interface ArtistProfileProps {
  artist: Artist;
  onClose: () => void;
  onArtworkClick: (artwork: any) => void;
}

export function ArtistProfile({ artist, onClose, onArtworkClick }: ArtistProfileProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-[#ffeb9b] via-lime-50 to-purple-50 rounded-3xl overflow-hidden max-w-6xl max-h-[90vh] w-full overflow-y-auto shadow-2xl"
      >
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </motion.button>

        {/* Hero Section with Background */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative h-64 overflow-hidden"
        >
          <img
            src={artist.backgroundImage}
            alt={`Perfil de ${artist.name}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          {/* Artist Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute bottom-8 left-8"
          >
            <h1 className="text-4xl text-white mb-2 drop-shadow-lg">
              {artist.name}
            </h1>
            <div className="flex items-center gap-2 text-white/90">
              <span className="text-2xl">🎨</span>
              <span>Artista Selecionado</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="p-8"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-gray-700 leading-relaxed text-center text-lg mb-8"
          >
            {artist.bio}
          </motion.p>
        </motion.div>

        {/* Artworks Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="px-8 pb-8"
        >
          <h2 className="text-2xl text-center mb-6 bg-gradient-to-r from-lime-600 to-purple-600 bg-clip-text text-transparent">
            Obras do Artista
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {artist.artworks.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => onArtworkClick(artwork)}
              >
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-lime-100">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="text-sm truncate">{artwork.title}</h3>
                    </div>
                  </div>
                  
                  <div className="p-3">
                    <h3 className="text-sm text-gray-900 mb-1 truncate">
                      {artwork.title}
                    </h3>
                    <p className="text-gray-600 text-xs line-clamp-2 mb-2">
                      {artwork.description}
                    </p>
                    <span className="inline-block bg-gradient-to-r from-lime-100 to-lime-200 text-lime-700 text-xs px-2 py-1 rounded-full">
                      {artwork.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}