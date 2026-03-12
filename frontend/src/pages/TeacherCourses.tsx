import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Plus, BookOpen, Users, Clock, MoreVertical, Edit2, Trash2, Search } from 'lucide-react';
import { Widget } from '../components/Widgets';

const Courses: FC = () => {
  const courses = [
    {
      id: 1,
      title: "Matemática Avançada: Cálculo I",
      students: 45,
      lessons: 24,
      duration: "40h",
      status: "Ativo",
      color: "from-blue-500/20 to-indigo-500/20",
      border: "border-blue-500/30",
    },
    {
      id: 2,
      title: "Física Quântica para Iniciantes",
      students: 32,
      lessons: 18,
      duration: "30h",
      status: "Ativo",
      color: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-500/30",
    },
    {
      id: 3,
      title: "Álgebra Linear e Geometria",
      students: 12,
      lessons: 12,
      duration: "20h",
      status: "Rascunho",
      color: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/30",
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header section with Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Seus Cursos</h1>
          <p className="text-zinc-400">Gerencie seu catálogo de aulas e conteúdos.</p>
        </div>
        
        <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-6 py-3 rounded-full font-medium transition-all shadow-lg shadow-blue-500/20 active:scale-95">
          <Plus size={20} />
          Criar Novo Curso
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Widget title="Total de Cursos" value="12" icon={<BookOpen />} />
        <Widget title="Cursos Ativos" value="8" icon={<BookOpen />} />
        <Widget title="Média de Alunos" value="28" icon={<Users />} />
      </div>

      {/* Search & Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            type="text" 
            placeholder="Buscar cursos..." 
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
          />
        </div>
        <button className="bg-zinc-900 border border-zinc-800 px-6 rounded-2xl text-zinc-400 hover:text-white transition-colors">
          Filtros
        </button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`apple-card relative overflow-hidden group border ${course.border}`}
          >
            {/* Background Gradient Accent */}
            <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-zinc-900/80 rounded-2xl border border-zinc-800 group-hover:border-white/20 transition-colors">
                  <BookOpen className="text-blue-400" />
                </div>
                <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
              
              <div className="grid grid-cols-2 gap-4 mt-auto pt-6">
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <Users size={16} />
                  <span>{course.students} alunos</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <Clock size={16} />
                  <span>{course.duration}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between pt-6 border-t border-zinc-800/50">
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                  course.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {course.status}
                </span>
                
                <div className="flex gap-2">
                  <button className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-colors">
                    <Edit2 size={16} className="text-zinc-400" />
                  </button>
                  <button className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-red-500/10 transition-colors group/del">
                    <Trash2 size={16} className="text-zinc-400 group-hover/del:text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
