import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface NewsModalProps {
  onClose: () => void;
}

export function NewsModal({ onClose }: NewsModalProps) {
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
                src="https://images.unsplash.com/photo-1660479123634-2c700dfbbbdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWJyYXJ5JTIwYm9va3MlMjByZWFkaW5nfGVufDF8fHx8MTc1OTMxNDU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Projeto Gelatecas Literárias"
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
                className="text-3xl mb-6 bg-gradient-to-r from-lime-600 to-purple-600 bg-clip-text text-transparent"
              >
                Projeto Gelatecas Literárias
              </motion.h2>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-6"
              >
                <span className="inline-block bg-gradient-to-r from-lime-100 to-lime-200 text-lime-700 px-4 py-2 rounded-full">
                  IFMA Timon
                </span>
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-700 leading-relaxed space-y-4"
              >
                <p className="mb-4">
                  <strong>INCENTIVAR HÁBITOS DE BOA LEITURA</strong> para alunos do IFMA Timon, enfrentando, assim, o processo de <strong>"Desletramento"</strong> literário pós-Internet.
                </p>
                
                <p className="mb-4">
                  As <strong>GELATECAS</strong> se oferecem como espaço cultural para incentivar a leitura, que faz melhorar o vocabulário, a interpretação de texto e a própria escrita, além de ampliar universo analítico e cultural.
                </p>
                
                <p className="mb-4">
                  O projeto transforma geladeiras antigas em bibliotecas coloridas e acessíveis, distribuídas estrategicamente pelo campus para criar pontos de leitura atrativos e inovadores.
                </p>
                
                <p>
                  Uma iniciativa que une sustentabilidade, arte e educação, proporcionando aos estudantes uma nova forma de conectar-se com a literatura e desenvolver o hábito da leitura prazerosa.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
  );
}