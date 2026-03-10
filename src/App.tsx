import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Departments from './components/Departments';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-light">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Departments />
        <section id="about" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-3xl -z-10" />
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" 
                alt="Equipe Médica" 
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full -z-10" />
            </div>
            <div>
              <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Sobre Nós</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-dark mb-6">Excelência Médica e Humanização</h3>
              <p className="text-dark/70 text-lg mb-6">
                Fundado em 2006, o Centro Médico Nova Vida nasceu com a missão de democratizar o acesso à saúde de qualidade, sem abrir mão do atendimento humanizado e personalizado.
              </p>
              <p className="text-dark/70 mb-8 font-light leading-relaxed">
                Nossa infraestrutura conta com equipamentos de última geração e uma equipe multidisciplinar altamente qualificada para oferecer um diagnóstico preciso e tratamentos eficazes em mais de 20 especialidades médicas.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold">01</div>
                  <p className="text-sm font-semibold text-dark leading-tight mt-1">Atendimento personalizado focado no paciente</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold">02</div>
                  <p className="text-sm font-semibold text-dark leading-tight mt-1">Equipamentos de alta definição e tecnologia</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Testimonials />
        <section className="py-24 bg-white text-center">
            <div className="max-w-4xl mx-auto px-6 px-8 py-16 rounded-[3rem] bg-linear-to-br from-primary to-primary-light text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-4xl font-bold mb-6 relative z-10">Pronto para cuidar da sua saúde?</h3>
                <p className="text-white/80 text-lg mb-10 relative z-10">Agende sua consulta hoje mesmo e descubra um novo padrão de atendimento médico.</p>
                <button className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-light transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer relative z-10">
                    Clique aqui para Agendar
                </button>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
