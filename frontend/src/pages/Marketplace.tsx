import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Star, Clock, User, Filter, Globe, BookOpen } from 'lucide-react';

const Marketplace: FC = () => {
  const categories = ['Todos', 'Matemática', 'Física', 'Química', 'Idiomas', 'Programação', 'Música'];
  
  const courses = [
    {
      id: 1,
      name: "Dominando Integrais & Derivadas",
      instructor: "Prof. Ricardo Duarte",
      price: "R$ 149,90",
      rating: 4.8,
      reviews: 124,
      duration: "12h",
      lessons: 24,
      image: "https://images.unsplash.com/photo-1596495573105-d14658e10393?w=800&auto=format&fit=crop&q=60",
      tag: "Mais Vendido"
    },
    {
      id: 2,
      name: "Física Quântica para Curiosos",
      instructor: "Prof. Helena Costa",
      price: "R$ 199,00",
      rating: 4.9,
      reviews: 89,
      duration: "18h",
      lessons: 32,
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60",
      tag: "Novo"
    },
    {
      id: 3,
      name: "Inglês para Negócios Internacionais",
      instructor: "Prof. Sarah Jenkins",
      price: "R$ 297,00",
      rating: 4.7,
      reviews: 215,
      duration: "40h",
      lessons: 60,
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=60",
      tag: "Best Seller"
    }
  ];

  return (
    <div className="space-y-12 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden apple-card bg-gradient-to-br from-blue-900/40 via-zinc-900 to-zinc-900 p-12 border border-zinc-800/50">
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-black text-white tracking-tight leading-tight mb-6 italic uppercase">
              Expanda sua <span className="text-blue-500">Mente</span> com os Melhores
            </h1>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed font-medium">
              Explore centenas de cursos criados por professores especialistas para impulsionar sua carreira e conhecimento.
            </p>
            <div className="relative overflow-hidden rounded-full p-px bg-gradient-to-r from-zinc-700 to-transparent group">
              <div className="relative flex items-center bg-black/50 backdrop-blur-xl rounded-full">
                <Search className="absolute left-6 text-zinc-500" size={20} />
                <input 
                  type="text" 
                  placeholder="O que você quer aprender hoje?" 
                  className="w-full bg-transparent border-none focus:ring-0 py-5 pl-16 pr-8 text-white text-lg placeholder:text-zinc-600 font-medium" 
                />
                <button className="mr-2 bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-500 transition-all active:scale-95">
                  Buscar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-800 pb-8">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
          {categories.map((cat, i) => (
            <button key={i} className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold border transition-all ${i === 0 ? 'bg-white text-black border-white' : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'}`}>
              {cat}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 bg-zinc-900 text-zinc-300 px-6 py-3 rounded-full font-bold border border-zinc-800 hover:text-white transition-colors">
          <Filter size={18} />
          <span>Filtros Avançados</span>
        </button>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {courses.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="apple-card group p-0 overflow-hidden border border-zinc-800/50 flex flex-col h-full bg-zinc-900/50"
          >
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={course.image} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={course.name}
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black italic uppercase tracking-widest text-blue-400 border border-blue-500/30">
                {course.tag}
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
            </div>

            <div className="p-8 flex flex-col flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-500">
                  <Star size={14} fill="currentColor" />
                </div>
                <span className="text-zinc-300 font-bold text-sm tracking-tight">{course.rating}</span>
                <span className="text-zinc-600 text-xs font-medium">({course.reviews} reviews)</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                {course.name}
              </h3>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                  <User size={14} />
                  <span>{course.instructor}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-8 mb-8 border-b border-zinc-800/50">
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
                  <Clock size={14} />
                  <span>{course.duration} de Vídeo</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
                  <BookOpen size={14} />
                  <span>{course.lessons} Aulas</span>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <div>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1 italic">Investimento</p>
                  <p className="text-2xl font-black text-white italic tracking-tight">{course.price}</p>
                </div>
                <button className="bg-white text-black p-4 rounded-2xl shadow-xl hover:bg-zinc-200 transition-all active:scale-90 flex items-center justify-center">
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
