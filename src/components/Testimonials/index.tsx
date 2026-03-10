import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Ana Rodrigues',
    role: 'Paciente de Cardiologia',
    text: 'O atendimento no Nova Vida superou todas as minhas expectativas. Os médicos são extremamente atenciosos e as instalações são de primeira.',
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    name: 'João Paulo Santos',
    role: 'Pai de paciente',
    text: 'Levei meu filho no atendimento pediátrico e fomos muito bem recebidos. A dra. foi muito paciente e explicou tudo com clareza.',
    image: 'https://i.pravatar.cc/150?img=12',
  },
  {
    name: 'Marta Oliveira',
    role: 'Paciente de Ginecologia',
    text: 'Ambiência acolhedora e processos rápidos. Agendei pelo site e fui atendida exatamente no horário marcado. Recomendo muito!',
    image: 'https://i.pravatar.cc/150?img=5',
  },
  {
    name: 'Ricardo Mendes',
    role: 'Check-up Executivo',
    text: 'Fazer o check-up anual aqui é muito prático. Todos os exames são feitos no mesmo local com agilidade e precisão. Recomendo muito!',
    image: 'https://i.pravatar.cc/150?img=3',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Experiências</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-dark">O que nossos pacientes dizem</h3>
          </div>
          <div className="hidden md:block">
            <p className="text-dark/60 text-right">Mais de 150.000 vidas transformadas através<br />de um cuidado médico de excelência.</p>
          </div>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-16 testimonials-swiper"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 h-full flex flex-col">
                <div className="text-primary/20 mb-6">
                  <Quote size={40} fill="currentColor" />
                </div>
                <p className="text-dark/70 italic mb-8 grow">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary/10" />
                  <div>
                    <h4 className="font-bold text-dark">{t.name}</h4>
                    <p className="text-xs text-primary font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .testimonials-swiper .swiper-pagination-bullet {
          width: 24px;
          height: 6px;
          border-radius: 10px;
          background: var(--color-primary);
          opacity: 0.2;
          transition: all 0.3s;
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          width: 48px;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
