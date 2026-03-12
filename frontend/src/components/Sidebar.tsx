import { BarChart3, Users, BookOpen, Calendar, FileText, CreditCard, Trophy, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { authService } from "../auth";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Sidebar({ isAdmin }: { isAdmin?: boolean }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = authService.getState();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const nameInitial = user?.first_name ? user.first_name.charAt(0).toUpperCase() : 'U';
  const fullName = user ? `${user.first_name} ${user.last_name || ''}` : 'Usuário';

  const items = isAdmin ? [
    { icon: BarChart3, label: "Dashboard", path: "/admin" },
    { icon: Users, label: "Alunos", path: "/admin/students" },
    { icon: BookOpen, label: "Cursos", path: "/admin/courses" },
    { icon: Calendar, label: "Agenda", path: "/admin/schedule" },
    { icon: FileText, label: "Materiais", path: "/admin/documents" },
    { icon: CreditCard, label: "Pagamentos", path: "/admin/payments" },
    { icon: Trophy, label: "Conquistas", path: "/admin/achievements" },
  ] : [
    { icon: BarChart3, label: "Meu Painel", path: "/dashboard" },
    { icon: BookOpen, label: "Minhas Aulas", path: "/classes" },
    { icon: Calendar, label: "Calendário", path: "/calendar" },
    { icon: BookOpen, label: "Marketplace", path: "/marketplace" },
    { icon: Trophy, label: "Conquistas", path: "/achievements" },
    { icon: FileText, label: "Documentos", path: "/documents" },
    { icon: CreditCard, label: "Pagamentos", path: "/payments" },
  ];

  return (
    <aside className="w-64 h-screen glass border-r border-zinc-800 flex flex-col p-4 fixed left-0 top-0">
      <div className="mb-10 px-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          BPS
        </h1>
        <p className="text-xs text-zinc-500 font-medium">Best Part School</p>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-zinc-500 group-hover:text-white")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-zinc-400 hover:bg-red-500/10 hover:text-red-500 group"
        >
          <LogOut className="w-5 h-5 text-zinc-500 group-hover:text-red-500" />
          <span className="font-medium">Sair</span>
        </button>
      </div>

      <div className="mt-auto border-t border-zinc-800 pt-4 flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-blue-500">
          {nameInitial}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{fullName}</p>
          <p className="text-xs text-zinc-500">{isAdmin ? "Professor" : "Aluno"}</p>
        </div>
      </div>
    </aside>
  );
}
