import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Users, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-radial-[at_top_right] from-primary/10 via-transparent to-transparent">
      {/* Decorative Circles */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldCheck size={14} />
            <span>Sua Saúde em Primeiro Lugar</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-dark leading-tight mb-6">
            Cuidado humanizado e <span className="text-primary italic">resultados</span> excepcionais.
          </h1>
          
          <p className="text-lg text-dark/70 mb-8 max-w-xl">
            No Centro Médico Nova Vida, unimos tecnologia de ponta e uma equipe dedicada para oferecer o melhor tratamento para você e sua família.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="btn-primary flex items-center justify-center gap-2">
              Agendar Consulta <ChevronRight size={18} />
            </button>
            <button className="btn-outline">Nossas Unidades</button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
            <div>
              <div className="text-3xl font-bold text-dark mb-1">20+</div>
              <div className="text-sm text-dark/60">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-dark mb-1">95%</div>
              <div className="text-sm text-dark/60">Satisfação</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-dark mb-1">5k+</div>
              <div className="text-sm text-dark/60">Pacientes Anuais</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
            <img
              src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?q=80&w=2070&auto=format&fit=crop"
              alt="Médicos sorridentes"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-dark/40 via-transparent to-transparent" />
          </div>

          {/* Floating Cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl flex items-center gap-4 hidden sm:flex"
          >
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <div>
              <div className="text-sm font-bold text-dark">Agende agora</div>
              <div className="text-xs text-dark/60">Horários disponíveis</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-8 -left-8 glass p-6 rounded-2xl shadow-xl hidden sm:block"
          >
            <div className="flex -space-x-3 mb-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="Pacientes"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-primary border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">
                +150k
              </div>
            </div>
            <div className="text-sm font-bold text-dark">Pacientes felizes</div>
            <div className="text-xs text-dark/60">Crescendo a cada dia</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
