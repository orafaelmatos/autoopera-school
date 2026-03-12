import type { FC } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, CreditCard, ArrowUpRight, ArrowDownRight, MoreVertical, Plus, ReceiptText, Banknote, ShieldCheck, Zap } from 'lucide-react';
import { Widget } from '../components/Widgets';

const Payments: FC = () => {
  const transactions = [
    { title: 'Matrícula: João Pedro', amount: '+ R$ 150,00', date: 'Hoje, 10:45', status: 'confirmado', method: 'PIX' },
    { title: 'Matrícula: Ana Clara', amount: '+ R$ 250,00', date: 'Ontem, 16:30', status: 'confirmado', method: 'Cartão' },
    { title: 'Transferência de Saldo', amount: '- R$ 1.200,00', date: '10 de Mar', status: 'pendente', method: 'Banco' },
    { title: 'Acesso Premium: Curso Física', amount: '+ R$ 199,90', date: '08 de Mar', status: 'confirmado', method: 'PIX' },
    { title: 'Pagamento: Prof. Ricardo', amount: '- R$ 450,00', date: '05 de Mar', status: 'estornado', method: 'Cartão' },
  ];

  return (
    <div className="space-y-12 pb-24">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-10 px-12 apple-card bg-gradient-to-br from-emerald-900/10 via-zinc-900 to-zinc-900 border-emerald-500/20">
        <div>
          <h1 className="text-4xl font-black text-white italic tracking-tight mb-2 uppercase">
            Gestão <span className="text-emerald-500">Financeira</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed font-medium">
            Seu saldo em tempo real, transações e controle de recebimentos.
          </p>
        </div>
        
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-black italic uppercase tracking-widest text-xs hover:bg-emerald-500 transition-all active:scale-95 shadow-xl shadow-emerald-500/20">
            Sacar Saldo
          </button>
          <button className="flex items-center justify-center p-4 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white transition-all">
            <Plus size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Widget 
          title="Saldo Disponível" 
          value="R$ 4.850" 
          subtitle="Disponível para saque" 
          icon={<Banknote className="text-emerald-400 w-5 h-5" />} 
        />
        <Widget 
          title="Ganhos Mensais" 
          value="R$ 12.450" 
          subtitle="+18.5% este mês" 
          icon={<TrendingUp className="text-indigo-400 w-5 h-5" />} 
        />
        <Widget 
          title="Pagamentos Pendentes" 
          value="R$ 1.200" 
          subtitle="Processando na rede" 
          icon={<Clock className="text-orange-400 w-5 h-5" />} 
        />
        <Widget 
          title="Segurança" 
          value="Ativa" 
          subtitle="Conta Verificada" 
          icon={<ShieldCheck className="text-blue-400 w-5 h-5" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Transaction History */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Histórico de Transações</h2>
            <button className="text-xs font-black text-zinc-500 uppercase tracking-widest hover:text-white transition-colors">Exportar CSV</button>
          </div>
          
          <div className="apple-card border border-zinc-800/50 p-4">
            <div className="space-y-6">
              {transactions.map((t, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center justify-between p-4 bg-black/30 border border-zinc-800/30 rounded-2xl group transition-all cursor-pointer hover:border-zinc-700 hover:bg-zinc-800/20"
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <div className={`p-4 rounded-xl border ${t.amount.startsWith('+') ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/10' : 'bg-red-500/5 text-red-500 border-red-500/10'}`}>
                      {t.method === 'PIX' ? <Zap size={20} /> : <CreditCard size={20} />}
                    </div>
                    <div className="truncate">
                      <p className="text-white font-bold text-sm uppercase tracking-tight line-clamp-1">{t.title}</p>
                      <p className="text-zinc-600 text-[10px] font-black italic uppercase tracking-widest">{t.date} • {t.method}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8 pl-4 shrink-0">
                    <div className="text-right">
                      <p className={`text-sm font-black italic tracking-tight ${t.amount.startsWith('+') ? 'text-emerald-400' : 'text-zinc-200'}`}>
                        {t.amount}
                      </p>
                      <span className={`text-[10px] font-black italic uppercase tracking-widest ${t.status === 'confirmado' ? 'text-emerald-500' : t.status === 'pendente' ? 'text-orange-500' : 'text-zinc-500'}`}>
                        {t.status}
                      </span>
                    </div>
                    <button className="p-2 text-zinc-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            <button className="w-full mt-6 py-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-[10px] font-black uppercase tracking-widest italic text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all">
              Ver Transações Legadas
            </button>
          </div>
        </div>

        {/* Payment Summary / Cards */}
        <div className="lg:col-span-4 space-y-8">
          <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Cartões Salvos</h2>
          <div className="apple-card bg-gradient-to-br from-indigo-700 to-indigo-900 p-8 border-none relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <CreditCard size={120} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[180px]">
              <div className="flex justify-between items-start">
                <ReceiptText size={32} className="text-white/40" />
                <button className="p-2 bg-white/20 rounded-lg backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all">
                  <Edit2 size={16} className="text-white" />
                </button>
              </div>
              <div>
                <p className="text-white font-black italic tracking-widest text-lg mb-2">**** **** **** 4852</p>
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-white/40 text-[10px] font-black uppercase italic">Vencimento</span>
                    <span className="text-white font-bold text-sm tracking-widest italic">12 / 2028</span>
                  </div>
                  <div className="p-2 bg-white rounded-lg shadow-xl shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="w-8 h-4 object-contain" alt="Visa" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <button className="w-full flex items-center justify-center gap-2 p-5 border border-zinc-800 border-dashed rounded-3xl text-zinc-500 font-bold hover:border-zinc-700 hover:text-white transition-all group">
            <Plus size={18} className="group-hover:rotate-90 transition-transform" />
            Adicionar Novo Método
          </button>
        </div>
      </div>
    </div>
  );
};

// Fixed missing import for Edit2
import { Edit2 } from 'lucide-react';
import { Clock } from 'lucide-react';

export default Payments;
