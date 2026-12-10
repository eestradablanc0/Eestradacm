import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_MEDIA, CONTACT_CONFIG } from '../data/content';
import { EditorialImage } from './EditorialImage';

const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Lectura de plataformas',
    description:
      'Entiendo los códigos de cada red y cómo conversan las audiencias para adaptar el mensaje al formato real.',
  },
  {
    number: '02',
    title: 'Criterio publicitario',
    description:
      'Planifico contenidos con objetivos claros, combinando estrategia de marca con narrativa visual.',
  },
  {
    number: '03',
    title: 'Ejecución de punta a punta',
    description:
      'Bajo ideas a piezas terminadas —diseño, video e IA aplicada— adaptándome a los recursos de cada proyecto.',
  },
];

export const About: React.FC = () => {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-20 border-t border-[#BCBCB6]/60 bg-[#ECE9DF]/45 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Editorial Column: Heading + Portrait + LinkedIn */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#2C4A43]">Sobre mí</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.3vw,3rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#383733]">
              Un poco de cómo pienso y trabajo.
            </h2>

            {/* Harmonious Editorial Portrait Frame */}
            <div className="relative mt-9 max-w-[340px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 -right-3 -bottom-3 left-3 border border-[#BCBCB6]/75"
              />
              <EditorialImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                fallbackLabel="Esme Estrada"
                className="relative z-10 aspect-[4/5] w-full border border-[#BCBCB6]/50"
                imgClassName="object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Right Narrative & Editorial List Column */}
          <div className="lg:col-span-7 lg:pt-9">
            <div className="space-y-5 text-[16px] leading-[1.75] text-[#383733]">
              <p>
                Mi camino empezó en la publicidad tradicional, pasó por
                comunicación interna corporativa y hoy se enfoca en{' '}
                <span className="font-medium text-[#2C4A43]">
                  Social Media y contenido
                </span>{' '}
                para proyectos culturales y marcas.
              </p>

              <p className="text-[#5E5C56]">
                Esa mezcla me permite mirar cada cuenta con dos lentes: entender
                qué necesita comunicar el negocio y traducirlo a los códigos
                reales de cada plataforma, sin caer en fórmulas genéricas.
              </p>
            </div>

            {/* Structured Unboxed Pillars Separated by Hairlines */}
            <div className="mt-10 border-t border-[#BCBCB6]/70 pt-6">
              <p className="mb-4 text-[13px] font-medium text-[#5E5C56]">
                Lo que combino en mi trabajo diario
              </p>
              <ul className="divide-y divide-[#BCBCB6]/50">
                {ABOUT_PILLARS.map((pillar) => (
                  <li key={pillar.number} className="py-4 first:pt-2 last:pb-0">
                    <p className="text-[15px] leading-[1.65] text-[#5E5C56]">
                      <span className="font-serif text-[14px] text-[#C65C3B] tabular-nums">
                        {pillar.number}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[#BCBCB6]">
                        ·
                      </span>
                      <strong className="font-semibold text-[#383733]">
                        {pillar.title}:
                      </strong>{' '}
                      {pillar.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 border-t border-[#BCBCB6]/60 pt-6">
              <a
                href={CONTACT_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#2C4A43] transition-colors duration-200 hover:text-[#C65C3B] whitespace-nowrap"
              >
                <span className="border-b border-[#2C4A43]/40 pb-0.5 transition-colors duration-200 group-hover:border-[#C65C3B]">
                  Conocé mi recorrido en LinkedIn
                </span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
