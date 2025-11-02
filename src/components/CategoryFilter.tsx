import { motion } from "motion/react";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const categoryIcons: { [key: string]: string } = {
  "desenho": "✏️",
  "pintura": "🎨",
  "música": "🎵",
  "teatro": "🎭",
  "literatura": "📚",
  "impressão 3d": "🖨️",
  "fotografia": "📸",
  "dança": "💃"
};

const categoryColors: { [key: string]: string } = {
  "desenho": "from-yellow-400 to-yellow-500",
  "pintura": "from-lime-400 to-lime-500",
  "música": "from-blue-400 to-blue-500",
  "teatro": "from-purple-400 to-purple-500",
  "literatura": "from-orange-400 to-orange-500",
  "impressão 3d": "from-gray-400 to-gray-500",
  "fotografia": "from-pink-400 to-pink-500",
  "dança": "from-rose-400 to-rose-500"
};

export function CategoryFilter({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="mb-12"
    >
      <h2 className="text-2xl mb-6 text-center bg-gradient-to-r from-lime-600 to-purple-600 bg-clip-text text-transparent">
        Categorias
      </h2>
      
      <div className="flex justify-center gap-4 overflow-x-auto pb-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCategoryChange(null)}
          className={`px-6 py-3 rounded-full transition-all duration-300 ${
            activeCategory === null
              ? "bg-gradient-to-r from-lime-500 to-lime-600 text-white shadow-lg"
              : "bg-white border-2 border-lime-200 text-lime-700 hover:border-lime-400"
          }`}
        >
          Todas
        </motion.button>
        
        {categories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 ${
              activeCategory === category
                ? `bg-gradient-to-r ${categoryColors[category] || "from-lime-400 to-lime-500"} text-white shadow-lg`
                : "bg-white border-2 border-lime-200 text-lime-700 hover:border-lime-400"
            }`}
          >
            <span className="text-lg">{categoryIcons[category] || "🎨"}</span>
            <span className="capitalize">{category}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}