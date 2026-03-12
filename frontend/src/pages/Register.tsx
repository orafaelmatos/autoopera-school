import { useState, type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, User, Mail, Lock, ArrowRight, BookOpen, GraduationCap, Languages, Music } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Register: FC = () => {
  const [role, setRole] = useState<'TEACHER' | 'STUDENT'>('STUDENT');
  const [subject, setSubject] = useState<'ENGLISH' | 'MUSIC' | 'GENERAL'>('GENERAL');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/users/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          first_name: formData.first_name,
          last_name: formData.last_name,
          role: role,
          subject: role === 'TEACHER' ? subject : 'GENERAL'
        })
      });

      if (response.ok) {
        toast.success('Conta criada com sucesso! Faça login.');
        navigate('/login');
      } else {
        const data = await response.json();
        toast.error('Erro no registro: ' + (data.username || data.email || 'Verifique seus dados.'));
      }
    } catch (err) {
      toast.error('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-zinc-900 rounded-3xl border border-zinc-800 mb-6">
            <UserPlus className="text-indigo-500" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight italic uppercase">Crie sua conta</h1>
          <p className="text-zinc-500 mt-2 font-medium">Escolha seu perfil e personalize sua experiência</p>
        </div>

        <form onSubmit={handleRegister} className="apple-card grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1 italic">Nome</label>
                <input 
                  required
                  type="text" 
                  value={formData.first_name}
                  onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                  placeholder="Seu nome" 
                  className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1 italic">Sobrenome</label>
                <input 
                  required
                  type="text" 
                  value={formData.last_name}
                  onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                  placeholder="Seu sobrenome" 
                  className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1 italic">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input 
                  required
                  type="text" 
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  placeholder="Username único" 
                  className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1 italic">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="seu@email.com" 
                  className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1 italic">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input 
                  required
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="••••••••" 
                  className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 ml-1">Você é um...</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button"
                  onClick={() => setRole('TEACHER')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${role === 'TEACHER' ? 'bg-indigo-500/10 border-indigo-500 text-white' : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'}`}
                >
                  <GraduationCap size={24} />
                  <span className="text-xs font-bold">Professor</span>
                </button>
                <button 
                  type="button"
                  onClick={() => { setRole('STUDENT'); setSubject('GENERAL'); }}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${role === 'STUDENT' ? 'bg-emerald-500/10 border-emerald-500 text-white' : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'}`}
                >
                  <BookOpen size={24} />
                  <span className="text-xs font-bold">Aluno</span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {role === 'TEACHER' && (
                <motion.div 
                  key="subject-selection"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 ml-1">Ramo de Atuação</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      type="button"
                      onClick={() => setSubject('ENGLISH')}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${subject === 'ENGLISH' ? 'bg-blue-500/10 border-blue-500 text-white' : 'bg-black/40 border-zinc-800 text-zinc-600'}`}
                    >
                      <Languages size={18} />
                      <span className="text-xs font-bold">Inglês</span>
                    </button>
                    <button 
                      type="button"
                      onClick={() => setSubject('MUSIC')}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${subject === 'MUSIC' ? 'bg-purple-500/10 border-purple-500 text-white' : 'bg-black/40 border-zinc-800 text-zinc-600'}`}
                    >
                      <Music size={18} />
                      <span className="text-xs font-bold">Música</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="md:col-span-2 pt-4">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 group active:scale-[0.98] shadow-lg shadow-indigo-500/20 disabled:opacity-50"
            >
              {loading ? 'Processando...' : 'Registrar Agora'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>

        <p className="text-center mt-8 text-zinc-500">
          Já possui conta?{' '}
          <Link to="/login" className="text-indigo-400 hover:underline font-medium">Faça login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
