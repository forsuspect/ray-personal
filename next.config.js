"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: "", email: "", password: "" });
  const [students, setStudents] = useState<any[]>([]);
  const router = useRouter();

  // Load students from localStorage on mount
  useEffect(() => {
    const savedStudents = localStorage.getItem("registeredStudents");
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin Login
    if (email === "admin@rayana.com" && password === "admin123") {
      setIsAdmin(true);
      return;
    }

    // Check localStorage for registered students
    const student = students.find(s => s.email === email && s.password === password);
    
    if (student || (email === "cliente@rayana.com" && password === "premium123")) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "student");
      localStorage.setItem("currentUser", JSON.stringify(student || { name: "Aluna Premium" }));
      router.push("/dashboard/student");
    } else if (email === "admin@rayana.com" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "admin");
      router.push("/dashboard/admin");
    } else {
      setError("Acesso negado. Verifique suas credenciais.");
    }
  };

  const registerStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    localStorage.setItem("registeredStudents", JSON.stringify(updatedStudents));
    setNewStudent({ name: "", email: "", password: "" });
    alert("Aluna cadastrada com sucesso!");
  };

  return (
    <main className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-premium-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-premium-rosegold/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-8">
            <Image 
              src="/logo.png" 
              alt="Rayana Maria" 
              width={220} 
              height={60} 
              className="brightness-0 invert opacity-90 mx-auto"
            />
          </Link>
          <span className="text-premium-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">Acesso Exclusivo</span>
        </div>

        <div className="bg-white/5 border border-white/10 p-10 md:p-14 rounded-[48px] backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold px-1">Credenciais de Acesso</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-MAIL"
                required
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-premium-gold transition-all text-white font-light text-sm tracking-widest"
              />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="SENHA"
                required
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-premium-gold transition-all text-white font-light text-sm tracking-widest"
              />
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-[10px] italic text-center"
              >
                {error}
              </motion.p>
            )}

            <button type="submit" className="w-full bg-premium-gold text-premium-black py-5 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-premium-gold/10">
              Entrar no Sistema
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-xs text-white/40 font-light italic leading-relaxed">
              Sistema inteligente de alta performance. <br />
              <span className="text-[9px] uppercase tracking-widest mt-2 block">Criptografia de Ponta a Ponta</span>
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link href="/#contato" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-premium-gold transition-colors">
            Esqueceu sua senha? Entre em contato
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
