import { Sidebar } from "./components/Sidebar";

export default function Layout({ children, isAdmin }: { children: React.ReactNode, isAdmin?: boolean }) {
  return (
    <div className="flex bg-black min-h-screen text-white font-sans">
      <Sidebar isAdmin={isAdmin} />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="btn-secondary text-sm">Suporte</button>
            <button className="btn-primary text-sm">
              {isAdmin ? "Novo Curso" : "Agendar Aula"}
            </button>
          </div>
        </header>

        <section className="animate-in fade-in duration-500 slide-in-from-bottom-4">
          {children}
        </section>
      </main>
    </div>
  );
}
