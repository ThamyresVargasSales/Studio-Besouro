import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface Artwork {
  id: string;
  title: string;
  artist: string;
  category: string;
  imageUrl: string;
  description: string;
}

interface ImageModalProps {
  artwork: Artwork;
  onClose: () => void;
  onArtistClick: (artistName: string) => void;
}

export function ImageModal({ artwork, onClose, onArtistClick }: ImageModalProps) {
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
            className="bg-white rounded-3xl overflow-hidden max-w-6xl max-h-[90vh] w-full flex flex-col lg:flex-row shadow-2xl"
          >
            {/* Image Section */}
            <div className="lg:w-3/4 relative">
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-64 lg:h-full object-cover"
              />
              
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </motion.button>
            </div>

            {/* Info Section */}
            <div className="lg:w-1/3 p-8">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl mb-4 bg-gradient-to-r from-lime-600 to-purple-600 bg-clip-text text-transparent"
              >
                {artwork.title}
              </motion.h2>
              
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={() => onArtistClick(artwork.artist)}
                className="text-lg text-lime-600 hover:text-lime-700 transition-colors duration-200 mb-4 block"
              >
                por {artwork.artist}
              </motion.button>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-6"
              >
                <span className="inline-block bg-gradient-to-r from-lime-100 to-lime-200 text-lime-700 px-4 py-2 rounded-full">
                  {artwork.category}
                </span>
              </motion.div>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-700 leading-relaxed"
              >
                {artwork.description}
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
  );
}