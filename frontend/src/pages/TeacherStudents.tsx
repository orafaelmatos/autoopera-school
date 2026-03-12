import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, Mail, MoreVertical, ShieldCheck, Users } from 'lucide-react';
import { Widget } from '../components/Widgets';

const Students: FC = () => {
  const students = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.j@example.com",
      courses: 3,
      joined: "Jan 2024",
      status: "Ativo",
      avatar: "https://ui-avatars.com/api/?name=Alice+Johnson&background=0D8ABC&color=fff",
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob.smith@example.com",
      courses: 1,
      joined: "Feb 2024",
      status: "Ativo",
      avatar: "https://ui-avatars.com/api/?name=Bob+Smith&background=2ecc71&color=fff",
    },
    {
      id: 3,
      name: "Charlie Davis",
      email: "charlie.d@example.com",
      courses: 2,
      joined: "Dec 2023",
      status: "Inativo",
      avatar: "https://ui-avatars.com/api/?name=Charlie+Davis&background=e74c3c&color=fff",
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Seus Alunos</h1>
          <p className="text-zinc-400">Gerencie matrículas e acompanhe o desempenho dos alunos.</p>
        </div>
        
        <button className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 rounded-full font-medium transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
          <UserPlus size={20} />
          Convidar Aluno
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Widget title="Total de Alunos" value="156" icon={<Users />} />
        <Widget title="Novos (Mês)" value="+12" icon={<UserPlus />} />
        <Widget title="Taxa de Retenção" value="94%" icon={<ShieldCheck />} />
      </div>

      {/* Search & Bulk Actions */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome ou e-mail..." 
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button className="bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-2xl text-zinc-400 hover:text-white transition-colors">
            Filtros
          </button>
          <button className="bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-2xl text-zinc-400 hover:text-white transition-colors">
            Exportar CSV
          </button>
        </div>
      </div>

      {/* Students Table/List */}
      <div className="apple-card overflow-x-auto border border-zinc-800/50">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="px-6 py-4 text-zinc-500 font-medium text-sm">Aluno</th>
              <th className="px-6 py-4 text-zinc-500 font-medium text-sm">Status</th>
              <th className="px-6 py-4 text-zinc-500 font-medium text-sm">Cursos</th>
              <th className="px-6 py-4 text-zinc-500 font-medium text-sm">Desde</th>
              <th className="px-6 py-4 text-zinc-500 font-medium text-sm">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {students.map((student, idx) => (
              <motion.tr 
                key={student.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group hover:bg-zinc-900/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={student.avatar} alt="" className="w-10 h-10 rounded-xl" />
                    <div>
                      <div className="text-white font-medium">{student.name}</div>
                      <div className="text-zinc-500 text-xs">{student.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    student.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-300 text-sm">
                  {student.courses} cursos
                </td>
                <td className="px-6 py-4 text-zinc-500 text-sm">
                  {student.joined}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button title="Enviar E-mail" className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all">
                      <Mail size={16} />
                    </button>
                    <button title="Ver Perfil" className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Students;
