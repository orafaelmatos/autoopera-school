import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Target, Zap, Award, Flame, CheckCircle } from 'lucide-react';

const Achievements: FC = () => {
  const stats = [
    { label: 'Pontuação Total', value: '4.850 XP', icon: <Zap className="text-yellow-400" /> },
    { label: 'Posição no Ranking', value: 'Top 5%', icon: <Trophy className="text-blue-400" /> },
    { label: 'Ofensiva Atual', value: '15 dias', icon: <Flame className="text-orange-500" /> },
  ];

  const badges = [
    { name: 'Primeiros Passos', desc: 'Completou sua primeira aula no sistema.', date: 'Jan 2024', status: 'conquered', icon: <Medal /> },
    { name: 'Maratonista Expert', desc: 'Assistiu 10 horas de conteúdo em 7 dias.', date: 'Fev 2024', status: 'conquered', icon: <Trophy /> },
    { name: 'Sábio do Cálculo', desc: 'Atingiu a nota máxima em Integrais II.', date: 'Mar 2024', status: 'conquered', icon: <Star /> },
    { name: 'Mestre Curioso', desc: 'Concluiu todos os rascunhos em progresso.', date: 'Próximo...', status: 'locked', icon: <Target /> },
    { name: 'Social Star', desc: 'Ajudou 5 alunos no fórum de física.', date: '3/5 completado', status: 'locked', icon: <Zap /> },
    { name: 'Graduado Elite', desc: 'Certificado oficial de Cálculo III.', date: 'Faltam 10 aulas', status: 'locked', icon: <Award /> },
  ];

  return (
    <div className="space-y-12 pb-24">
      {/* Header section with Stats */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-8 px-12 apple-card bg-gradient-to-r from-blue-900/20 via-zinc-900 to-zinc-900 border-zinc-800/50 relative overflow-hidden">
        <div className="relative z-10 flex-1">
          <h1 className="text-4xl font-black text-white tracking-tight mb-4 italic uppercase">
            Suas <span className="text-blue-500">Conquistas</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
            Acompanhe seu progresso, ganhe XP e desbloqueie recompensas exclusivas enquanto aprende.
          </p>
        </div>
        
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col gap-2 p-5 bg-black/40 backdrop-blur-xl border border-zinc-800/50 rounded-2xl min-w-[150px]">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 flex items-center justify-center">{stat.icon}</div>
                <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest italic">{stat.label}</span>
              </div>
              <p className="text-xl font-black text-white italic tracking-tight">{stat.value}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {badges.map((badge, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className={`apple-card p-8 border flex flex-col items-center text-center group relative overflow-hidden ${
              badge.status === 'locked' ? 'border-zinc-800 opacity-60 grayscale' : 'border-blue-500/30 bg-blue-500/5'
            }`}
          >
            {badge.status === 'conquered' && (
              <div className="absolute top-4 right-4 text-emerald-500 bg-emerald-500/10 p-1.5 rounded-full border border-emerald-500/20">
                <CheckCircle size={16} />
              </div>
            )}
            
            <div className={`p-6 rounded-3xl mb-6 border transition-all duration-500 group-hover:scale-110 ${
              badge.status === 'locked' ? 'bg-zinc-800/50 border-zinc-700' : 'bg-blue-600/10 border-blue-500/30 text-blue-500 shadow-lg shadow-blue-500/10'
            }`}>
              {badge.icon}
            </div>

            <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-2">
              {badge.name}
            </h3>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed mb-6">
              {badge.desc}
            </p>

            <div className={`mt-auto text-[10px] font-black italic uppercase tracking-widest px-4 py-2 rounded-full border ${
              badge.status === 'locked' ? 'text-zinc-600 border-zinc-800' : 'text-blue-400 border-blue-400/20'
            }`}>
              {badge.date}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
