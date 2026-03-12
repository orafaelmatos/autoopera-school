import { type FC } from 'react';
import { TrendingUp, Users, BookOpen, DollarSign, Calendar, Search, ArrowUpRight, ArrowDownRight, Languages, Music, MoreVertical } from 'lucide-react';
import { Widget } from '../components/Widgets';
import { authService } from '../auth';

const TeacherDashboard: FC = () => {
  const { user } = authService.getState();
  const subject = authService.getSubject();
  const isEnglish = subject === 'ENGLISH';
  const isMusic = subject === 'MUSIC';

  const stats = {
    revenue: isEnglish ? "R$ 15.200" : isMusic ? "R$ 8.400" : "R$ 12.450",
    students: isEnglish ? "184" : isMusic ? "92" : "156",
    courses: isEnglish ? "12" : isMusic ? "6" : "8",
  };

  const topCourses = isEnglish ? [
    { name: "IELTS Preparation Masterclass", students: 56, rev: "R$ 8.400", trend: "up" },
    { name: "Business English for Tech", students: 42, rev: "R$ 4.800", trend: "up" },
    { name: "Grammar Hacks: Advanced", students: 28, rev: "R$ 2.000", trend: "down" },
  ] : isMusic ? [
    { name: "Teoria Musical Aplicada", students: 34, rev: "R$ 3.100", trend: "up" },
    { name: "Guitarra Blues: Improviso", students: 28, rev: "R$ 2.800", trend: "up" },
    { name: "Piano para Iniciantes", students: 30, rev: "R$ 2.500", trend: "up" },
  ] : [
    { name: "Matemática para Concursos", students: 45, rev: "R$ 4.500", trend: "up" },
    { name: "Inglês Instrumental", students: 32, rev: "R$ 3.840", trend: "up" },
    { name: "Física Básica", students: 28, rev: "R$ 2.100", trend: "down" },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header section with Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className={`p-5 rounded-3xl border ${isEnglish ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' : isMusic ? 'bg-purple-500/10 border-purple-500/20 text-purple-500' : 'bg-zinc-900 border-zinc-800 text-zinc-400'}`}>
            {isEnglish ? <Languages size={32} /> : isMusic ? <Music size={32} /> : <BookOpen size={32} />}
          </div>
          <div>
            <h1 className="text-4xl font-black italic tracking-tight text-white mb-2 uppercase">
              Olá, <span className={isEnglish ? 'text-blue-500' : isMusic ? 'text-purple-500' : 'text-indigo-500'}>
                {user?.first_name || 'Professor'}
              </span>
            </h1>
            <p className="text-zinc-500 font-medium">
              {isEnglish ? 'Monitorando progresso linguístico e fluência.' : isMusic ? 'Gerenciando evolução rítmica e harmônica.' : 'Gerencie seus cursos e acompanhe seus alunos.'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-full font-medium transition-all active:scale-95 text-sm uppercase tracking-widest text-[10px] italic">
            <Search size={16} />
            <span>Buscar</span>
          </button>
          <button className={`flex items-center gap-2 text-white px-6 py-3 rounded-full font-black transition-all shadow-lg active:scale-95 text-xs uppercase italic tracking-widest ${isEnglish ? 'bg-blue-600 shadow-blue-500/20' : isMusic ? 'bg-purple-600 shadow-purple-500/20' : 'bg-indigo-600 shadow-indigo-500/20'}`}>
            <Calendar size={16} />
            <span>Nova Aula</span>
          </button>
        </div>
      </div>

      {/* Main Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Widget 
          title="Faturamento Mensal" 
          value={stats.revenue} 
          subtitle="+18% vs mês anterior" 
          icon={<DollarSign className="text-emerald-400 w-5 h-5" />} 
        />
        <Widget 
          title="Total de Alunos" 
          value={stats.students} 
          subtitle="+12 novos este mês" 
          icon={<Users className="text-blue-400 w-5 h-5" />} 
        />
        <Widget 
          title="Cursos Ativos" 
          value={stats.courses} 
          subtitle="2 rascunhos em progresso" 
          icon={<BookOpen className="text-purple-400 w-5 h-5" />} 
        />
        <Widget 
          title="Taxa de Conclusão" 
          value="84%" 
          subtitle="Média dos últimos 3 meses" 
          icon={<TrendingUp className="text-orange-400 w-5 h-5" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Course Performance Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Performance ({isEnglish ? 'English' : isMusic ? 'Music' : 'Geral'})</h2>
            <button className="text-[10px] font-black uppercase italic tracking-widest text-zinc-500 hover:text-white transition-colors">Ver todos</button>
          </div>
          
          <div className="apple-card overflow-hidden border border-zinc-800/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-800/50">
                    <th className="px-6 py-4 text-zinc-500 font-black text-[10px] uppercase tracking-widest italic">Título do Curso</th>
                    <th className="px-6 py-4 text-zinc-500 font-black text-[10px] uppercase tracking-widest italic text-center">Alunos Ativos</th>
                    <th className="px-6 py-4 text-zinc-500 font-black text-[10px] uppercase tracking-widest italic text-right">Receita Acumulada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/30">
                  {topCourses.map((course, idx) => (
                    <tr key={idx} className="group hover:bg-zinc-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-white font-bold text-sm uppercase tracking-tight">{course.name}</span>
                          <span className="text-zinc-600 text-[10px] font-black italic uppercase tracking-widest">Atualizado há 2 dias</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-zinc-300 font-bold text-sm">{course.students}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2 text-sm">
                          <span className="text-white font-black italic tracking-tight">{course.rev}</span>
                          {course.trend === 'up' ? 
                            <ArrowUpRight size={14} className="text-emerald-400" /> : 
                            <ArrowDownRight size={14} className="text-red-400" />
                          }
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar/Notifications for Teacher */}
        <div className="space-y-6">
          <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Atividades Recentes</h2>
          <div className="apple-card space-y-6 border border-zinc-800/50">
            {[
              { user: "Lucas M.", action: isEnglish ? "Completou lição de Grammar" : isMusic ? "Finalizou módulo de Solfejo" : "Matriculou-se no Curso de Física", time: "10m atrás" },
              { user: "Sofia A.", action: isEnglish ? "Passou no level B2" : isMusic ? "Dominou escala Pentatônica" : "Concluiu o módulo 3 de Inglês", time: "1h atrás" },
              { user: "André L.", action: "Enviou uma dúvida técnica", time: "3h atrás" },
              { user: "Financeiro", action: "Recebimento confirmado (R$ 150)", time: "Ontem" },
            ].map((activity, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 shrink-0 group-hover:border-blue-500/50 transition-colors">
                  <MoreVertical size={14} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-zinc-300 line-clamp-2"><span className="text-white font-medium">{activity.user}</span> {activity.action}</p>
                  <p className="text-[11px] text-zinc-600 font-black italic uppercase tracking-widest">{activity.time}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-4 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-500 rounded-2xl text-[10px] font-black uppercase tracking-widest italic transition-colors mt-2">
              Ver histórico completo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
