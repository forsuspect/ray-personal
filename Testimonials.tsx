"use client";

import { motion } from "framer-motion";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  UserPlus,
  Activity,
  ArrowDownRight,
  Filter
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function AdminDashboard() {
  return (
    <div className="flex bg-[#050505] min-h-screen text-white">
      <Sidebar type="admin" />
      
      <main className="flex-1 ml-64 p-10">
        {/* Header Section */}
        <header className="flex justify-between items-start mb-12">
          <div>
            <span className="text-premium-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-2 block">Painel de Controle</span>
            <h1 className="font-serif text-5xl italic">Visão Geral</h1>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">
              <Filter size={14} /> Filtrar Período
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-premium-gold text-premium-black rounded-full text-[10px] uppercase tracking-widest font-bold hover:scale-105 transition-all">
              <UserPlus size={14} /> Nova Aluna
            </button>
          </div>
        </header>

        {/* Global Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Total Alunas", value: "124", icon: Users, change: "+12%", up: true },
            { label: "Receita Mensal", value: "R$ 18.4k", icon: DollarSign, change: "+8%", up: true },
            { label: "Inadimplentes", value: "5", icon: AlertCircle, change: "-2%", up: true, color: "text-red-400" },
            { label: "Retenção", value: "94%", icon: Activity, change: "+3%", up: true, color: "text-green-400" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0A0A0A] border border-white/5 rounded-[32px] p-8 hover:border-premium-gold/30 transition-all"
            >
              <div className="flex justify-between items-center mb-6">
                <div className={`p-3 rounded-2xl bg-white/5 ${stat.color || "text-white"}`}>
                  <stat.icon size={20} />
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-bold ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {stat.change}
                </div>
              </div>
              <p className="text-xs text-white/40 uppercase tracking-widest mb-1">{stat.label}</p>
              <h2 className="text-4xl font-light">{stat.value}</h2>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Chart Placeholder */}
          <div className="lg:col-span-2 bg-[#0A0A0A] border border-white/5 rounded-[40px] p-8">
            <div className="flex justify-between items-center mb-10">
              <h3 className="font-serif text-2xl italic">Crescimento de Receita</h3>
              <select className="bg-transparent border-none text-[10px] uppercase tracking-widest text-white/40 outline-none">
                <option>Últimos 6 meses</option>
                <option>Este ano</option>
              </select>
            </div>
            
            <div className="h-64 flex items-end gap-4 px-4">
              {[40, 60, 45, 80, 70, 100].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="w-full bg-gradient-to-t from-premium-gold/5 to-premium-gold/40 rounded-t-xl group-hover:to-premium-gold transition-all"
                  />
                  <span className="text-[10px] text-white/20 uppercase">Mês {i+1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#0A0A0A] border border-white/5 rounded-[40px] p-8">
            <h3 className="font-serif text-2xl italic mb-8">Atividades Recentes</h3>
            <div className="space-y-6">
              {[
                { user: "Fernanda Lima", action: "Iniciou o treino de hoje", time: "Há 12 min", color: "bg-premium-gold" },
                { user: "Mariana Costa", action: "Pagamento confirmado", time: "Há 2h", color: "bg-green-500" },
                { user: "Juliana Silva", action: "Vencimento em 2 dias", time: "Há 4h", color: "bg-red-500" },
                { user: "Amanda Souza", action: "Novo cadastro realizado", time: "Há 1 dia", color: "bg-blue-500" },
              ].map((act, i) => (
                <div key={i} className="flex gap-4">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-xs border border-white/10">
                      {act.user.charAt(0)}
                    </div>
                    <div className={`absolute -right-1 -bottom-1 w-4 h-4 rounded-full border-2 border-[#0A0A0A] ${act.color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-bold">{act.user}</p>
                    <p className="text-[11px] text-white/40 mb-1">{act.action}</p>
                    <p className="text-[9px] text-white/20 uppercase tracking-widest">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 border border-white/5 rounded-2xl text-[9px] uppercase tracking-widest text-white/40 hover:bg-white/5 transition-all">
              Ver Todas as Atividades
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
