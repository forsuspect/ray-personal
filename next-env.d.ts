"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Settings, 
  Dumbbell, 
  TrendingUp, 
  User, 
  LogOut, 
  Check, 
  Zap, 
  Award,
  ArrowLeft,
  Camera,
  X
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// --- Types ---
type Role = 'admin' | 'student';
type Student = {
  name: string;
  username: string;
  email: string;
  pass: string;
  workout: string;
  blocked?: boolean;
};

export default function UnifiedPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeSection, setActiveSection] = useState("Visão Geral");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [trainingSeconds, setTrainingSeconds] = useState(0);
  const [isTraining, setIsTraining] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load data and check persistence on mount
  useEffect(() => {
    const saved = localStorage.getItem("registeredStudents");
    if (saved) setStudents(JSON.parse(saved));
    
    const savedUser = localStorage.getItem("savedUser");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      setIsLoggedIn(true);
      setActiveSection(user.role === 'admin' ? "Visão Geral" : "Meu Dashboard");
    }
  }, []);

  // Timer logic
  useEffect(() => {
    let timer: any;
    if (isTraining) {
      timer = setInterval(() => setTrainingSeconds(prev => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isTraining]);

  const showNotification = (title: string, message: string, type: 'success' | 'warn' = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const u = username.toLowerCase();
    if (u === "admin" && password === "admin123") {
      const user = { name: "Admin Master", role: "admin" };
      setCurrentUser(user);
      setIsLoggedIn(true);
      setActiveSection("Visão Geral");
      if (rememberMe) localStorage.setItem("savedUser", JSON.stringify(user));
    } else {
      const student = students.find(s => s.username === u && s.pass === password);
      if (student) {
        if (student.blocked) {
          setError("Sua conta está bloqueada. Contate a administração.");
          return;
        }
        const user = { ...student, role: "student" };
        setCurrentUser(user);
        setIsLoggedIn(true);
        setActiveSection("Meu Dashboard");
        if (rememberMe) localStorage.setItem("savedUser", JSON.stringify(user));
      } else {
        setError("Credenciais inválidas.");
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("savedUser");
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-premium-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-premium-rosegold/5 rounded-full blur-[120px]" />
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md z-10 md:mt-0 mt-[-18vh]">
          <div className="text-center mb-6 md:mb-12">
            <Image src="/logo.png" alt="Logo" width={180} height={50} className="brightness-0 invert mx-auto mb-3 md:mb-6" />
            <span className="text-premium-gold uppercase tracking-[0.4em] text-[10px] font-bold">Portal Exclusivo</span>
          </div>
          <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] backdrop-blur-xl">
            <form onSubmit={handleLogin} className="space-y-6">
              <input type="text" placeholder="USUÁRIO" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-premium-gold text-white text-sm tracking-widest uppercase" />
              <input type="password" placeholder="SENHA" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-premium-gold text-white text-sm tracking-widest" />
              
              <div className="flex items-center justify-between px-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="accent-premium-gold" />
                  <span className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">Lembrar-me</span>
                </label>
                <button type="button" className="text-[10px] uppercase tracking-widest text-premium-gold/60 hover:text-premium-gold transition-colors">Esqueci a senha</button>
              </div>

              <button type="submit" className="w-full bg-premium-gold text-premium-black py-5 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-bold">Entrar no Sistema</button>
              {error && <p className="text-red-400 text-[10px] text-center italic">{error}</p>}
            </form>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <div className="flex bg-[#050505] min-h-screen text-white font-sans overflow-x-hidden relative">
      {/* Sidebar */}
      <aside className={`w-64 bg-premium-black border-r border-white/5 fixed h-full flex flex-col p-8 z-[150] transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <Image src="/logo.png" alt="Logo" width={150} height={40} className="brightness-0 invert mb-12" />
        
        <nav className="flex-1 space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-white/20 block mb-4">Menu Principal</span>
          {(currentUser.role === 'admin' ? adminLinks : studentLinks).map(link => (
            <button
              key={link.name}
              onClick={() => {
                setActiveSection(link.name);
                if (window.innerWidth < 768) setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === link.name ? 'bg-premium-gold/10 text-premium-gold' : 'text-white/40 hover:bg-white/5'}`}
            >
              <link.icon size={16} />
              <span className="text-xs font-medium">{link.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto bg-white/5 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-premium-gold/20 flex items-center justify-center">👤</div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold truncate">{currentUser.name}</p>
            <p className="text-[9px] text-white/40 uppercase">{currentUser.role}</p>
          </div>
          <button onClick={logout} className="text-white/20 hover:text-white"><LogOut size={14}/></button>
        </div>
      </aside>

      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
        className="md:hidden fixed top-6 right-6 z-[160] bg-premium-gold text-premium-black p-3 rounded-2xl shadow-lg"
      >
        <Image src={isSidebarOpen ? "/icons/x.svg" : "/icons/menu.svg"} alt="Menu" width={24} height={24} />
      </button>

      {/* Main Content */}
      <main className="md:ml-64 flex-1 p-6 md:p-14 relative w-full max-w-[100vw] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {currentUser.role === 'admin' ? (
             activeSection === "Visão Geral" ? <AdminOverview stats={{ total: students.length }} key="ov" /> :
             activeSection === "Membros" ? <AdminMembers students={students} setStudents={setStudents} key="mb" /> :
             <PlaceholderView name={activeSection} key="pl" />
          ) : (
            activeSection === "Meu Dashboard" ? <StudentDashboard student={currentUser} key="db" onStart={() => setActiveSection("Iniciar Treino")} /> :
            activeSection === "Iniciar Treino" ? <TrainingMode workout={currentUser.workout} onEnd={() => setActiveSection("Meu Dashboard")} key="tr" /> :
            <PlaceholderView name={activeSection} key="pl" />
          )}
        </AnimatePresence>

        {/* Notifications */}
        <div className="fixed bottom-10 right-10 flex flex-col gap-4 z-[100]">
          {notifications.map(n => (
            <motion.div key={n.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-premium-black border border-white/10 p-6 rounded-3xl min-w-[300px] flex items-center gap-4 shadow-2xl border-l-4 border-l-premium-gold">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-premium-gold"><Zap size={16} /></div>
               <div>
                 <h4 className="text-xs font-bold uppercase">{n.title}</h4>
                 <p className="text-[11px] text-white/40 italic">{n.message}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}

// --- Subcomponents ---

function AdminOverview({ stats }: any) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="font-serif text-5xl italic mb-12">Visão Geral</h1>
      <div className="grid grid-cols-3 gap-6">
        <StatCard label="Alunas Cadastradas" value={stats.total} />
        <StatCard label="Acessos Hoje" value="12" color="text-premium-gold" />
        <StatCard label="Frequência" value="92%" />
      </div>
    </motion.div>
  );
}

function AdminMembers({ students, setStudents }: { students: Student[], setStudents: any }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="font-serif text-5xl italic mb-12">Membros</h1>
      <div className="bg-white/5 border border-white/5 rounded-[40px] p-10">
        <div className="space-y-4">
          {students.map(s => (
            <div key={s.email} className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5 group hover:border-premium-gold/30 transition-all">
              <div className="flex items-center gap-6 flex-1">
                <div className="w-12 h-12 rounded-full bg-premium-gold/10 flex items-center justify-center text-premium-gold font-bold">{s.name.charAt(0)}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-white font-bold">{s.name}</p>
                    <span className={`text-[8px] px-2 py-0.5 rounded-full uppercase tracking-widest ${s.blocked ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                      {s.blocked ? 'Bloqueada' : 'Ativa'}
                    </span>
                  </div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest">{s.username}</p>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                <button className="p-2 bg-white/5 hover:bg-premium-gold hover:text-black rounded-lg transition-all" title="Editar Treino">
                  <Dumbbell size={14} />
                </button>
                <button 
                  onClick={() => {
                    const updated = students.map(x => x.username === s.username ? { ...x, blocked: !x.blocked } : x);
                    setStudents(updated);
                    localStorage.setItem("registeredStudents", JSON.stringify(updated));
                  }}
                  className={`p-2 bg-white/5 rounded-lg transition-all ${s.blocked ? 'text-green-400 hover:bg-green-500' : 'text-red-400 hover:bg-red-500'} hover:text-white`}
                  title={s.blocked ? 'Desbloquear' : 'Bloquear'}
                >
                  {s.blocked ? <Unlock size={14} /> : <Lock size={14} />}
                </button>
                <button 
                  onClick={() => {
                    if(confirm('Remover aluna permanentemente?')) {
                      const updated = students.filter(x => x.username !== s.username);
                      setStudents(updated);
                      localStorage.setItem("registeredStudents", JSON.stringify(updated));
                    }
                  }}
                  className="p-2 bg-white/5 text-white/20 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                  title="Remover"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function StudentDashboard({ student, onStart }: any) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <header className="mb-12">
        <span className="text-premium-gold uppercase tracking-widest text-[10px] font-bold block mb-2">Bem-vinda</span>
        <h1 className="font-serif text-5xl italic">Olá, {student.name.split(' ')[0]}</h1>
      </header>
      <div className="grid grid-cols-4 gap-6 mb-12">
        <StatCard label="Peso" value="64.5 kg" />
        <StatCard label="Meta" value="62.0 kg" />
        <StatCard label="Frequência" value="4/5" />
        <StatCard label="Status" value="Ativo" color="text-green-500" />
      </div>
      <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 flex justify-between items-center">
        <div>
          <h3 className="font-serif text-2xl italic mb-2">Treino do Dia</h3>
          <p className="text-xs text-white/40 italic">Gerado automaticamente por IA</p>
        </div>
        <button onClick={onStart} className="bg-premium-gold text-premium-black px-8 py-4 rounded-full text-[10px] uppercase font-bold tracking-widest hover:scale-105 transition-all">Iniciar Treino agora</button>
      </div>
    </motion.div>
  );
}

function TrainingMode({ workout, onEnd }: any) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-premium-gold text-[10px] uppercase font-bold tracking-widest mb-2">Modo Foco</h2>
        <h1 className="text-5xl font-mono">00:12:45</h1>
      </div>
      <div className="space-y-4">
        {(workout || "Pular corda 3x1min<br>Agachamento 3x15").split('<br>').map((ex: string, i: number) => (
          <div key={i} className="bg-white/5 p-6 rounded-3xl flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-all">
            <div className="w-8 h-8 rounded-full border border-premium-gold/30 flex items-center justify-center text-xs text-premium-gold">{i+1}</div>
            <span className="text-sm">{ex}</span>
          </div>
        ))}
      </div>
      <button onClick={onEnd} className="w-full mt-12 bg-white text-premium-black py-5 rounded-2xl text-[10px] uppercase font-bold tracking-widest">Finalizar Sessão</button>
    </motion.div>
  );
}

function StatCard({ label, value, color = "text-white" }: any) {
  return (
    <div className="bg-white/5 border border-white/5 p-8 rounded-[32px]">
      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">{label}</p>
      <h2 className={`text-3xl font-light ${color}`}>{value}</h2>
    </div>
  );
}

function PlaceholderView({ name }: { name: string }) {
  return (
    <div className="text-center py-40">
      <h2 className="font-serif text-3xl italic text-white/20">{name}</h2>
      <p className="text-xs text-white/10 mt-2 italic">Em desenvolvimento no ecossistema SaaS</p>
    </div>
  );
}

const adminLinks = [
  { name: "Visão Geral", icon: LayoutDashboard },
  { name: "Membros", icon: Users },
  { name: "Biblioteca", icon: BookOpen },
  { name: "Configurações", icon: Settings },
];

const studentLinks = [
  { name: "Meu Dashboard", icon: LayoutDashboard },
  { name: "Meu Treino", icon: Dumbbell },
  { name: "Evolução", icon: TrendingUp },
  { name: "Perfil", icon: User },
];
