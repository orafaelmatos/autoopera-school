import type { FC } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, Video, MapPin, Plus } from 'lucide-react';

const CalendarPage: FC = () => {
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const dates = Array.from({ length: 35 }, (_, i) => i - 3); // Mocking a month view

  const events = [
    { date: 12, time: '14:00', title: 'Cálculo II - João', type: 'online' },
    { date: 12, time: '16:30', title: 'Física I - Sofia', type: 'presencial' },
    { date: 15, time: '09:00', title: 'Inglês - Business', type: 'online' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Calendário</h1>
          <p className="text-zinc-400">Gerencie seus horários e aulas agendadas.</p>
        </div>
        <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold transition-all hover:bg-zinc-200 active:scale-95 shadow-lg shadow-white/10">
          <Plus size={20} />
          Novo Agendamento
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Grid */}
        <div className="lg:col-span-2 apple-card border border-zinc-800/50 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white">Março 2026</h2>
            <div className="flex gap-2">
              <button className="p-2 bg-zinc-800 rounded-xl hover:bg-zinc-700 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="p-2 bg-zinc-800 rounded-xl hover:bg-zinc-700 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden border border-zinc-800">
            {days.map(day => (
              <div key={day} className="bg-zinc-900/50 py-4 text-center text-xs font-bold text-zinc-500 uppercase tracking-widest">
                {day}
              </div>
            ))}
            {dates.map((date, i) => {
              const hasEvents = events.some(e => e.date === date);
              const isToday = date === 12;

              return (
                <div key={i} className="bg-zinc-900 min-h-[100px] p-2 hover:bg-zinc-800/50 transition-colors relative group">
                  <span className={`text-sm font-medium ${date > 0 && date <= 31 ? 'text-zinc-300' : 'text-zinc-700'} ${isToday ? 'bg-blue-600 text-white w-7 h-7 flex items-center justify-center rounded-full' : ''}`}>
                    {date > 0 && date <= 31 ? date : ''}
                  </span>
                  {hasEvents && (
                    <div className="mt-2 space-y-1">
                      {events.filter(e => e.date === date).map((e, idx) => (
                        <div key={idx} className="text-[10px] p-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md truncate">
                          {e.time} {e.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Agenda */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Agenda: Hoje</h2>
          <div className="space-y-4">
            {events.filter(e => e.date === 12).map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="apple-card border border-zinc-800/50 p-5 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold">{event.time}</p>
                      <p className="text-zinc-500 text-xs">Duração: 60 min</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{event.title}</h3>
                <div className="flex items-center gap-4 pt-4 border-t border-zinc-800">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs">
                    {event.type === 'online' ? <Video size={14} /> : <MapPin size={14} />}
                    <span>{event.type === 'online' ? 'Google Meet' : 'Presencial'}</span>
                  </div>
                  <button className="ml-auto text-xs font-bold text-blue-500 hover:underline">
                    Ver detalhes
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
