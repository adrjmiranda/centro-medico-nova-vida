import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-dark text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              NV
            </div>
            <span className="text-xl font-bold tracking-tight">
              Nova<span className="text-primary">Vida</span>
            </span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Oferecendo cuidados de saúde de qualidade e humanizados desde 2006. Sua vida é o nosso compromisso.
          </p>
          <div className="flex items-center gap-4">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8">Links Rápidos</h4>
          <ul className="flex flex-col gap-4 text-white/60 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Início</a></li>
            <li><a href="#about" className="hover:text-primary transition-colors">Sobre Nós</a></li>
            <li><a href="#departments" className="hover:text-primary transition-colors">Especialidades</a></li>
            <li><a href="#testimonials" className="hover:text-primary transition-colors">Depoimentos</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Agendar Consulta</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8">Especialidades</h4>
          <ul className="flex flex-col gap-4 text-white/60 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Cardiologia</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Pediatria</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Ortopedia</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Neurologia</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Clínica Geral</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8">Contato</h4>
          <ul className="flex flex-col gap-6 text-white/60 text-sm">
            <li className="flex gap-4">
              <MapPin className="text-primary shrink-0" size={20} />
              <span>Av. Paulista, 1000 - Bela Vista, São Paulo - SP, 01310-100</span>
            </li>
            <li className="flex gap-4">
              <Phone className="text-primary shrink-0" size={20} />
              <span>(11) 99999-9999</span>
            </li>
            <li className="flex gap-4">
              <Mail className="text-primary shrink-0" size={20} />
              <span>contato@centromediconovavida.com.br</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-xs">
          © {currentYear} Centro Médico Nova Vida. Todos os direitos reservados.
        </p>
        <p className="text-white/40 text-xs flex items-center gap-1">
          2026 © Centro Médico Nova Vida. Feito com carinho por <a href="https://github.com/adrjmiranda" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Adriano Miranda</a>
        </p>
      </div>
    </footer>
  );
}
