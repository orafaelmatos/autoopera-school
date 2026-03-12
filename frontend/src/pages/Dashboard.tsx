import { type FC, useEffect, useState } from "react";
import { Book, CheckCircle2, Trophy, Target, Sparkles } from "lucide-react";
import { Widget, ProgressWidget } from "../components/Widgets";
import { authService } from "../auth";

const Dashboard: FC = () => {
  const [userName, setUserName] = useState("Aluno");

  useEffect(() => {
    const { user } = authService.getState();
    if (user?.first_name) {
      setUserName(user.first_name);
    } else if (user?.username) {
      setUserName(user.username);
    }
  }, []);

  const summary_stats = [
    { title: "Aulas Realizadas", value: "22 de 48", icon: <Book className="w-5 h-5 text-indigo-400"/> },
    { title: "Restantes", value: "26 aulas", icon: <CheckCircle2 className="w-5 h-5 text-emerald-400"/> },
    { title: "Conquistas", value: "3 de 5", icon: <Trophy className="w-5 h-5 text-amber-400"/> },
  ];

  const abilities = [
    { name: "Compreensão Auditiva", score: 6, max: 10 },
    { name: "Conversação", score: 5, max: 10 },
    { name: "Leitura", score: 7, max: 10 },
    { name: "Escrita", score: 4, max: 10 },
  ];

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-10 px-12 apple-card bg-gradient-to-br from-indigo-900/10 via-zinc-900 to-zinc-900 border-indigo-500/20">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-indigo-500/20 rounded-3xl border border-indigo-500/30 text-indigo-400 animate-pulse">
            <Sparkles size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white italic tracking-tight mb-2 uppercase">
              Olá, <span className="text-indigo-500">{userName}</span>!
            </h1>
            <p className="text-zinc-500 font-medium text-lg leading-relaxed">
              Pronto para sua próxima jornada de aprendizado hoje?
            </p>
          </div>
        </div>
        
        <div className="flex bg-black/40 p-2 rounded-2xl border border-zinc-800">
           <div className="px-6 py-3 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 italic">Level</p>
              <p className="text-xl font-black text-white italic">B2 Upper</p>
           </div>
           <div className="w-px h-10 bg-zinc-800 my-auto" />
           <div className="px-6 py-3 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 italic">Streak</p>
              <p className="text-xl font-black text-indigo-400 italic">12 Days</p>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Stats Widgets */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {summary_stats.map((stat, i) => (
              <Widget key={i} {...stat} />
            ))}
            <ProgressWidget title="Meta Anual" value="45% progresso" percentage={45} />
          </div>

          {/* Skills Section */}
          <div className="apple-card p-8 border border-zinc-800/50">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-indigo-500 rounded-full" />
              <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Suas Habilidades</h2>
            </div>
            
            <div className="space-y-8">
              {abilities.map((ability, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-black italic uppercase tracking-widest text-zinc-400">{ability.name}</span>
                    <span className="text-[10px] font-black text-zinc-600">{ability.score}/{ability.max}</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50">
                    <div 
                      className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all duration-1000" 
                      style={{ width: `${(ability.score/ability.max)*100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-zinc-800/50">
              <div className="flex items-center gap-2 text-zinc-500 mb-2 uppercase text-[10px] font-black italic tracking-widest">
                <Target className="w-3 h-3" />
                Objetivo Estratégico
              </div>
              <p className="text-xl font-black text-white italic uppercase tracking-tight mb-4">Fluência para Negócios Internacionais</p>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50">
                <div className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ width: "45%" }} />
              </div>
              <p className="text-[10px] font-black italic uppercase tracking-widest text-zinc-600 mt-2">45% do caminho percorrido</p>
            </div>
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <div className="apple-card border border-zinc-800/50">
            <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-8">Agenda do Aluno</h3>
            <div className="space-y-4">
              {[
                { date: "09 Mar 26", time: "14:00", topic: "Conditionals (If clauses)" },
                { date: "12 Mar 26", time: "14:00", topic: "Phrasal Verbs for Travel" },
                { date: "16 Mar 26", time: "14:00", topic: "Listening: TED Talk" },
              ].map((lesson, i) => (
                <div key={i} className="p-6 rounded-2xl bg-black/40 border border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-800/20 transition-all cursor-pointer group">
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest italic mb-2">
                    {lesson.date} • {lesson.time}
                  </p>
                  <h4 className="font-bold text-sm uppercase tracking-tight group-hover:text-indigo-400">{lesson.topic}</h4>
                </div>
              ))}
            </div>
          </div>

          <div className="apple-card border border-zinc-800/50">
            <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6">Conquistas Recentes</h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-xl bg-indigo-500/5 border border-indigo-500/20 text-[10px] font-black italic uppercase tracking-widest text-indigo-400">
                🎯 Primeiras 10 Aulas
              </span>
              <span className="px-4 py-2 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-[10px] font-black italic uppercase tracking-widest text-emerald-400">
                💬 Primeira Conversa
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
