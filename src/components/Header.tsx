import { motion } from "motion/react";
import { Search, Mail } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onContactClick: () => void;
}

export function Header({ searchQuery, setSearchQuery, onContactClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOutBack" }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-lime-200 p-4"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full overflow-hidden cursor-pointer shadow-lg bg-gradient-to-br from-lime-400 to-green-500 flex items-center justify-center"
        >
          <span className="text-2xl">🪲</span>
        </motion.div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-4 relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-lime-600 w-5 h-5" />
            <Input
              type="text"
              placeholder="Pesquisar artistas ou obras..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 rounded-full border-2 border-lime-200 focus:border-lime-400 focus:ring-lime-400 bg-white/90"
            />
          </div>
        </div>

        {/* Contact Button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onContactClick}
            className="rounded-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-6 py-3 shadow-lg"
          >
            <Mail className="w-4 h-4 mr-2" />
            Contato Curadoria
          </Button>
        </motion.div>
      </div>
    </motion.header>
  );
}