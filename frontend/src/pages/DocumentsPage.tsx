import type { FC } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, MoreVertical, Search, File, HardDrive, Clock, Star, Share2, Trash2 } from 'lucide-react';

const DocumentsPage: FC = () => {
  const documents = [
    { name: 'Cálculo-II-Apostila-2026.pdf', size: '4.5 MB', date: 'Hoje, 14:30', category: 'PDF', starred: true },
    { name: 'Exercicios-Fisica-Quantica.docx', size: '1.2 MB', date: 'Ontem, 09:15', category: 'DOCX', starred: false },
    { name: 'Cronograma-Semestral-2026.xlsx', size: '842 KB', date: '10 de Mar', category: 'XLSX', starred: true },
    { name: 'References-English-Business.pdf', size: '12.8 MB', date: '05 de Mar', category: 'PDF', starred: false },
    { name: 'Material-Apoio-Quimica.png', size: '3.1 MB', date: '01 de Mar', category: 'IMG', starred: false },
  ];

  return (
    <div className="space-y-12 pb-24">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-10 px-12 apple-card bg-gradient-to-br from-indigo-900/10 via-zinc-900 to-zinc-900 border-zinc-800/50">
        <div>
          <h1 className="text-4xl font-black text-white italic tracking-tight mb-2 uppercase">
            Repositório de <span className="text-indigo-500">Documentos</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed font-medium">
            Centralize todos os seus materiais e arquivos em um só lugar seguro.
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input 
              type="text" 
              placeholder="Buscar em arquivos..." 
              className="bg-black/50 border border-zinc-800 rounded-full py-3.5 pl-12 pr-6 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 w-full md:w-80 font-medium" 
            />
          </div>
          <button className="bg-white text-black px-8 py-3.5 rounded-full font-black italic uppercase tracking-widest text-xs hover:bg-zinc-200 transition-all active:scale-95 shadow-xl shadow-white/5">
            Upload
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Storage Stats Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          <div className="apple-card border-zinc-800/30 p-8 space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500 border border-indigo-500/20">
                <HardDrive size={24} />
              </div>
              <div>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Espaço Livre</p>
                <p className="text-xl font-black text-white italic tracking-tight">1.2 GB <span className="text-zinc-700">/ 5GB</span></p>
              </div>
            </div>
            
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 w-[24%]" />
            </div>

            <nav className="space-y-2">
              {[
                { label: 'Todos os Arquivos', icon: <File size={16} />, active: true },
                { label: 'Recentes', icon: <Clock size={16} />, active: false },
                { label: 'Arquivos Favoritos', icon: <Star size={16} />, active: false },
                { label: 'Compartilhados', icon: <Share2 size={16} />, active: false },
                { label: 'Lixeira', icon: <Trash2 size={16} />, active: false },
              ].map((item, i) => (
                <button key={i} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${item.active ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-zinc-500 hover:bg-zinc-800/30 border border-transparent hover:text-white'}`}>
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Documentation Table */}
        <div className="lg:col-span-3">
          <div className="apple-card border border-zinc-800/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-800/50">
                    <th className="px-6 py-5 text-zinc-500 font-black italic text-[10px] uppercase tracking-widest">Nome do Arquivo</th>
                    <th className="px-6 py-5 text-zinc-500 font-black italic text-[10px] uppercase tracking-widest">Tamanho</th>
                    <th className="px-6 py-5 text-zinc-500 font-black italic text-[10px] uppercase tracking-widest text-center">Data</th>
                    <th className="px-6 py-5 text-zinc-500 font-black italic text-[10px] uppercase tracking-widest text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/30">
                  {documents.map((doc, idx) => (
                    <motion.tr 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="group hover:bg-zinc-800/30 transition-all cursor-pointer"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className={`p-2.5 rounded-xl border ${doc.category === 'PDF' ? 'bg-red-500/5 text-red-500 border-red-500/10' : doc.category === 'DOCX' ? 'bg-blue-500/5 text-blue-500 border-blue-500/10' : 'bg-green-500/5 text-green-500 border-green-500/10'}`}>
                            <FileText size={18} />
                          </div>
                          <div>
                            <p className="text-white font-bold text-sm leading-tight group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{doc.name}</p>
                            <p className="text-zinc-600 text-[10px] font-black italic uppercase tracking-widest">{doc.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-zinc-500 text-sm font-medium">{doc.size}</td>
                      <td className="px-6 py-5 text-center text-zinc-500 text-sm font-medium">{doc.date}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-xl transition-all">
                            <Download size={18} />
                          </button>
                          <button className="p-2.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-xl transition-all">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentsPage;
