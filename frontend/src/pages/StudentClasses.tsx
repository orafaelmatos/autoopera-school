import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, BookOpen, CheckCircle2, ChevronRight, Search, Filter } from 'lucide-react';

const StudentClasses: FC = () => {
  const courses = [
    {
      id: 1,
      title: "Matemática Avançada",
      instructor: "Prof. Ricardo Duarte",
      progress: 75,
      nextLesson: "Cálculo de Integrais II",
      time: "Hoje às 14:00",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60",
      color: "blue"
    },
    {
      id: 2,
      title: "Física Quântica",
      instructor: "Prof. Helena Costa",
      progress: 40,
      nextLesson: "Dualidade Onda-Partícula",
      time: "Amanhã às 10:30",
      image: "https://images.unsplash.com/photo-1636466484362-ec10f048af98?w=800&auto=format&fit=crop&q=60",
      color: "purple"
    },
    {
      id: 3,
      title: "Inglês para Negócios",
      instructor: "Prof. Sarah Jenkins",
      progress: 90,
      nextLesson: "Negotiation Strategies",
      time: "Quinta às 09:00",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=60",
      color: "emerald"
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Minhas Aulas</h1>
          <p className="text-zinc-400">Continue de onde você parou.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              type="text" 
              placeholder="Buscar curso..." 
              className="bg-zinc-900 border border-zinc-800 rounded-full py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 w-full md:w-64"
            />
          </div>
          <button className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </header>

      {/* Course List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="apple-card group p-0 overflow-hidden border border-zinc-800/50 flex flex-col sm:flex-row h-full"
          >
            {/* Thumbnail */}
            <div className="relative w-full sm:w-48 lg:w-56 shrink-0 aspect-video sm:aspect-auto overflow-hidden bg-zinc-800">
              <img 
                src={course.image} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70" 
                alt={course.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent sm:bg-gradient-to-r" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                <button className="bg-white text-black p-4 rounded-full shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Play fill="currentColor" size={24} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1 min-w-0">
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-widest text-${course.color}-400`}>
                  {course.instructor}
                </span>
                {course.progress === 100 && <CheckCircle2 size={16} className="text-emerald-400" />}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors truncate">
                {course.title}
              </h3>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs text-zinc-500 mb-2 font-medium">
                    <span>Progresso</span>
                    <span className="text-zinc-300">{course.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      className={`h-full bg-${course.color}-500 rounded-full`} 
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5 text-zinc-400">
                    <BookOpen size={14} />
                    <span>Próxima: {course.nextLesson}</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-500 text-xs mt-1">
                  <Clock size={12} />
                  <span>{course.time}</span>
                </div>
                <button className="text-xs font-bold text-blue-500 flex items-center gap-1 group/btn">
                  Continuar <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats/Resume Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[
          { label: "Cursos em Andamento", value: "3" },
          { label: "Horas Estudadas (Mês)", value: "12.5h" },
          { label: "Badges Conquistadas", value: "8" },
        ].map((stat, i) => (
          <div key={i} className="apple-card border border-zinc-800/30 p-5">
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentClasses;
