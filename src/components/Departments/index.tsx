import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Baby, 
  Heart, 
  Brain, 
  Bone, 
  Eye, 
  Activity, 
  Thermometer 
} from 'lucide-react';

const departments = [
  {
    title: 'Clínica Geral',
    icon: Stethoscope,
    desc: 'Atendimento preventivo e diagnóstico completo para sua saúde.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Pediatria',
    icon: Baby,
    desc: 'Cuidado especializado para o crescimento saudável dos pequenos.',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    title: 'Cardiologia',
    icon: Heart,
    desc: 'Excelência em diagnóstico e tratamento do coração.',
    color: 'bg-red-50 text-red-600',
  },
  {
    title: 'Neurologia',
    icon: Brain,
    desc: 'Alta tecnologia para o cuidado com o sistema nervoso.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Ortopedia',
    icon: Bone,
    desc: 'Tratamentos modernos para ossos, músculos e articulações.',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Oftalmologia',
    icon: Eye,
    desc: 'Saúde ocular com tecnologia de ponta para sua visão.',
    color: 'bg-teal-50 text-teal-600',
  },
  {
    title: 'Check-up',
    icon: Activity,
    desc: 'Programas de prevenção personalizados para todas as idades.',
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Laboratório',
    icon: Thermometer,
    desc: 'Exames laboratoriais com rapidez e precisão nos resultados.',
    color: 'bg-purple-50 text-purple-600',
  },
];

export default function Departments() {
  return (
    <section id="departments" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Especialidades</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-dark mb-6">Nossos Departamentos</h3>
          <p className="text-dark/60 max-w-2xl mx-auto">
            Oferecemos uma ampla gama de serviços médicos especializados, unidos em um só lugar para sua conveniência e bem-estar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all bg-white group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${dept.color}`}>
                <dept.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-dark mb-3 group-hover:text-primary transition-colors">{dept.title}</h4>
              <p className="text-dark/60 text-sm leading-relaxed">
                {dept.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
