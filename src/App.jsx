import { useState } from "react";
import { Search, Mail, ChevronRight } from "lucide-react";
import beetleImage from "./assets/beetle.png";
import walkingBeetleImage from "./assets/walking-beetle.png";
import newsImage from "./assets/news.png";

const mockArtworks = [
  {
    id: "1",
    title: "Reflexões Urbanas",
    artist: "Marina Silva",
    category: "pintura",
    imageUrl: "https://images.unsplash.com/photo-1522573089570-b0a8e61bdfe5?w=500&h=500&fit=crop",
    description:
      "Uma exploração das dinâmicas urbanas através de cores vibrantes e formas abstratas que capturam a essência da vida metropolitana contemporânea.",
  },
  {
    id: "2",
    title: "Metamorfose",
    artist: "Carlos Roberto",
    category: "desenho",
    imageUrl: "https://images.unsplash.com/photo-1681235014294-588fea095706?w=500&h=500&fit=crop",
    description:
      "Desenho que captura a transformação e evolução da consciência humana através de técnicas tradicionais e inovadoras.",
  },
  {
    id: "3",
    title: "Harmonia em Movimento",
    artist: "Beatriz Andrade",
    category: "música",
    imageUrl: "https://images.unsplash.com/photo-1690742111196-3c496f905277?w=500&h=500&fit=crop",
    description:
      "Composição musical que explora a intersecção entre ritmo e emoção, criando pontes sonoras entre diferentes culturas.",
  },
  {
    id: "4",
    title: "Espelhos da Alma",
    artist: "Antonio Santos",
    category: "teatro",
    imageUrl: "https://images.unsplash.com/photo-1539964604210-db87088e0c2c?w=500&h=500&fit=crop",
    description:
      "Peça teatral que questiona as máscaras sociais e a autenticidade humana em um mundo cada vez mais digital.",
  },
  {
    id: "5",
    title: "Formas do Futuro",
    artist: "Helena Moreira",
    category: "impressão 3d",
    imageUrl: "https://images.unsplash.com/photo-1597765206558-6f4e06954f2f?w=500&h=500&fit=crop",
    description:
      "Esculturas digitais impressas em 3D que exploram formas orgânicas e a fusão entre tecnologia e natureza.",
  },
  {
    id: "6",
    title: "Momentos Eternos",
    artist: "Rafael Costa",
    category: "fotografia",
    imageUrl: "https://images.unsplash.com/photo-1584966393708-db43bab83773?w=500&h=500&fit=crop",
    description:
      "Série fotográfica que captura a beleza efêmera dos momentos cotidianos com uma perspectiva poética única.",
  },
  {
    id: "7",
    title: "Versos de Liberdade",
    artist: "Camila Oliveira",
    category: "literatura",
    imageUrl: "https://images.unsplash.com/photo-1513094116080-a9255c930d1a?w=500&h=500&fit=crop",
    description:
      "Coletânea de poemas que explora temas de identidade e resistência social com uma linguagem contemporânea e vibrante.",
  },
];

const categories = [
  "desenho",
  "pintura",
  "música",
  "teatro",
  "literatura",
  "impressão 3d",
  "fotografia",
];

const categoryIcons = {
  desenho: "✏️",
  pintura: "🎨",
  música: "🎵",
  teatro: "🎭",
  literatura: "📚",
  "impressão 3d": "🖨️",
  fotografia: "📸",
};

const newsItems = [
  {
    id: "1",
    title: "Principais notícias do IFMA-Campus Timon",
    description:
      "Projeto Gelatecas Literárias promove incentivo à leitura e combate ao desletramento literário.",
    imageUrl: newsImage,
    category: "IFMA Timon",
    fullContent: `
      <strong>INCENTIVAR HÁBITOS DE BOA LEITURA</strong> para alunos do IFMA Timon, enfrentando o processo de <strong>"Desletramento"</strong> literário pós-Internet.
      <br/><br/>
      As <strong>GELATECAS</strong> se oferecem como espaço cultural para incentivar a leitura, melhorando vocabulário, interpretação e escrita.
    `,
  },
  {
    id: "2",
    title: "Evento Cultural IFMA 2025",
    description:
      "Grande evento cultural reunirá artistas, estudantes e comunidade em celebração à arte e cultura local.",
    imageUrl:
      "https://images.unsplash.com/photo-1643321444939-ce662d82051e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    category: "Evento IFMA",
    fullContent: `
      O <strong>IFMA-Campus Timon</strong> anuncia seu maior evento cultural do ano, reunindo artistas locais e estudantes em celebração à arte.
    `,
  },
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);

  const filteredArtworks = mockArtworks.filter((artwork) => {
    const matchesSearch =
      !searchQuery ||
      artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === null || artwork.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // Simula o carregamento
  useState(() => {
    if (isLoading) {
      const timer = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => setIsLoading(false), 500);
            return 100;
          }
          return prev + 1.5;
        });
      }, 70);

      return () => clearInterval(timer);
    }
  });

  const handleNextNews = () => {
    setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length);
  };

  const currentNews = newsItems[currentNewsIndex];

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-[#ffeb9b] via-lime-50 to-purple-50 flex flex-col items-center justify-center">
        <div className="w-40 h-40 rounded-full overflow-hidden mb-8 shadow-2xl bg-gradient-to-br from-lime-100 to-purple-100 flex items-center justify-center">
          <img src={beetleImage} alt="Studio Besouro" className="w-full h-full" />
        </div>
        <h1 className="text-4xl mb-8 bg-gradient-to-r from-lime-600 to-purple-600 bg-clip-text text-transparent">
          Studio Besouro
        </h1>
        <div className="relative w-96">
          <div className="w-96 h-5 bg-white rounded-full shadow-inner border-2 border-lime-200 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-lime-400 to-lime-500 rounded-full transition-all duration-100"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <div
            className="absolute w-16 h-16 z-10 transform -translate-x-1/2 animate-bounce"
            style={{
              left: `${Math.max(7, Math.min(93, loadingProgress))}%`,
              top: "-22px",
            }}
          >
            <img
              src={walkingBeetleImage}
              alt="Besouro caminhando"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffeb9b] via-lime-50 to-purple-50">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-lime-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={beetleImage} alt="logo" className="w-12 h-12 rounded-full" />
          <h1 className="text-2xl font-bold text-lime-700">Studio Besouro</h1>
        </div>

        <div className="flex items-center gap-3">
          <Search className="text-lime-600" />
          <input
            type="text"
            placeholder="Pesquisar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border rounded-full px-3 py-2 outline-none focus:ring-2 focus:ring-lime-400"
          />
        </div>

        <button className="bg-purple-500 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition-all flex items-center gap-2">
          <Mail className="w-5 h-5" />
          Contato
        </button>
      </header>

      {/* PRINCIPAL */}
      <main className="max-w-6xl mx-auto p-6">
        <div
          className="relative h-80 rounded-3xl overflow-hidden shadow-lg mb-12 cursor-pointer"
          onClick={() => setShowNewsModal(true)}
        >
          <img
            src={currentNews.imageUrl}
            alt={currentNews.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-8 text-white">
            <h2 className="text-3xl mb-2">{currentNews.title}</h2>
            <p>{currentNews.description}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNextNews();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 rounded-full p-3"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-6 py-2 rounded-full ${
              activeCategory === null
                ? "bg-lime-500 text-white"
                : "bg-white border border-lime-300"
            }`}
          >
            Todas
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full flex items-center gap-2 ${
                activeCategory === cat
                  ? "bg-lime-400 text-white"
                  : "bg-white border border-lime-300"
              }`}
            >
              {categoryIcons[cat]} {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredArtworks.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArtwork(art)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden cursor-pointer"
            >
              <img src={art.imageUrl} alt={art.title} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{art.title}</h3>
                <p className="text-sm text-gray-500 mb-2">por {art.artist}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{art.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
