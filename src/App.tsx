/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  MapPin,
  BookOpen,
  Users,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  ChevronDown,
  ChevronUp,
  Heart,
  Activity,
  Image as ImageIcon,
} from "lucide-react";

const churchData = {
  name: "Iglesia Adventista del 7mo Día",
  subtitle: "PAMPAHASI CENTRAL",
  phone: "1234567890",
  whatsappMessage:
    "Hola, soy nuevo y me gustaría visitar la iglesia. ¿Me pueden dar más información?",
  prayerMessage: "Hola, me gustaría dejar un pedido de oración: ",
  socials: {
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
  },
  schedules: [
    {
      day: "Sábado",
      events: [
        { name: "Escuela Sabática", time: "09:00" },
        { name: "Culto Divino", time: "10:30" },
        { name: "(J.A.) Jovenes Adventistas", time: "17:00" },
      ],
    },
    {
      day: "Miércoles",
      events: [{ name: "Culto de Oración", time: "19:30" }],
    },
  ],
  leaders: [
    {
      department: "Ancianato",
      members: [
        { name: "Juan Pérez", role: "Primer Anciano", phone: "1234567890" },
        { name: "Carlos Gómez", role: "Anciano", phone: "1234567890" },
      ],
    },
    {
      department: "Ministerio Personal",
      members: [
        { name: "María Rodríguez", role: "Directora", phone: "1234567890" },
      ],
    },
    {
      department: "Jóvenes",
      members: [
        { name: "Luis Martínez", role: "Director JA", phone: "1234567890" },
      ],
    },
    {
      department: "Diaconisas",
      members: [
        {
          name: "Dorys Condori Quispe",
          role: "Directora Diaconizas",
          phone: "75256100",
        },
        { name: "Luis Martínez", role: "Diaconiza" },
        { name: "Luis Martínez", role: "" },
        { name: "Luis Martínez", role: "" },
      ],
    },
  ],
  gallery: [
    "https://picsum.photos/seed/church1/600/400",
    "https://picsum.photos/seed/church2/600/400",
    "https://picsum.photos/seed/church3/600/400",
    "https://picsum.photos/seed/church4/600/400",
  ],
};

const Header = () => (
  <div className="flex flex-col items-center">
    <div className="w-full h-40 bg-slate-100 overflow-hidden">
      <img
        src="https://picsum.photos/seed/adventist/800/400"
        alt="Banner"
        className="w-full h-full object-cover"
      />
    </div>
    <div className="-mt-14 mb-4 relative z-10">
      <div className="w-28 h-28 rounded-full border-4 border-white overflow-hidden bg-white shadow-sm">
        <img
          src="https://picsum.photos/seed/logo/200/200"
          alt="Logo"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
    <div className="text-center px-6 mb-6">
      <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
        {churchData.name}
      </h1>
      <p className="text-slate-500 mt-1 text-sm font-light">
        {churchData.subtitle}
      </p>
    </div>
  </div>
);

const CTA = () => (
  <div className="px-6 mb-8">
    <a
      href={`https://wa.me/${churchData.phone}?text=${encodeURIComponent(churchData.whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full bg-slate-900 hover:bg-slate-800 text-white text-center py-4 rounded-2xl font-medium text-sm transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
    >
      <MessageCircle size={18} strokeWidth={2} />
      Soy Nuevo / Quiero Visitar
    </a>
  </div>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 px-1">
    {children}
  </h2>
);

const Schedules = () => (
  <section>
    <SectionTitle>Horarios</SectionTitle>
    <div className="space-y-3">
      {churchData.schedules.map((schedule, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-medium text-slate-900 mb-4">{schedule.day}</h3>
          <ul className="space-y-3">
            {schedule.events.map((event, eIdx) => (
              <li
                key={eIdx}
                className="flex justify-between items-center text-sm"
              >
                <span className="text-slate-500 font-light">{event.name}</span>
                <span className="font-medium text-slate-900">{event.time}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

const SocialMedia = () => (
  <div className="flex justify-center gap-4 py-2">
    <a
      href={churchData.socials.facebook}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-white text-slate-600 flex items-center justify-center shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
    >
      <Facebook size={20} strokeWidth={1.5} />
    </a>
    <a
      href={churchData.socials.youtube}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-white text-slate-600 flex items-center justify-center shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
    >
      <Youtube size={20} strokeWidth={1.5} />
    </a>
    <a
      href={churchData.socials.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-white text-slate-600 flex items-center justify-center shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
    >
      <Instagram size={20} strokeWidth={1.5} />
    </a>
  </div>
);

const Ministries = () => (
  <section>
    <SectionTitle>Ministerios</SectionTitle>
    <div className="grid grid-cols-2 gap-3">
      <a
        href="#"
        className="bg-white border border-slate-100 p-5 rounded-2xl text-center shadow-sm flex flex-col items-center gap-3 hover:border-slate-200 transition-colors"
      >
        <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-600">
          <Users size={20} strokeWidth={1.5} />
        </div>
        <span className="font-medium text-sm text-slate-700">
          Conquistadores
        </span>
      </a>
      <a
        href="#"
        className="bg-white border border-slate-100 p-5 rounded-2xl text-center shadow-sm flex flex-col items-center gap-3 hover:border-slate-200 transition-colors"
      >
        <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-600">
          <Users size={20} strokeWidth={1.5} />
        </div>
        <span className="font-medium text-sm text-slate-700">Aventureros</span>
      </a>
    </div>
  </section>
);

const Resources = () => (
  <section>
    <SectionTitle>Recursos</SectionTitle>
    <div className="space-y-3">
      <a
        href="#"
        className="flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:border-slate-200 transition-colors"
      >
        <div className="bg-slate-50 p-3 rounded-xl text-slate-600">
          <BookOpen size={20} strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-slate-900 text-sm">
            Lección de Escuela Sabática
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 font-light">
            Estudio diario
          </p>
        </div>
      </a>
      <a
        href="#"
        className="flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:border-slate-200 transition-colors"
      >
        <div className="bg-slate-50 p-3 rounded-xl text-slate-600">
          <Youtube size={20} strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-slate-900 text-sm">
            Repaso en Video
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 font-light">
            Bosquejo semanal
          </p>
        </div>
      </a>
    </div>
  </section>
);

const Sports = () => (
  <section>
    <SectionTitle>Deportes</SectionTitle>
    <div className="grid grid-cols-2 gap-3">
      <a
        href="#"
        className="bg-white border border-slate-100 text-slate-700 hover:border-slate-200 p-4 rounded-2xl text-center font-medium text-sm transition-colors shadow-sm"
      >
        Grupo de Wally
      </a>
      <a
        href="#"
        className="bg-white border border-slate-100 text-slate-700 hover:border-slate-200 p-4 rounded-2xl text-center font-medium text-sm transition-colors shadow-sm"
      >
        Futsal
      </a>
    </div>
  </section>
);

const PrayerRequests = () => (
  <section>
    <a
      href={`https://wa.me/${churchData.phone}?text=${encodeURIComponent(churchData.prayerMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full bg-white border border-slate-100 hover:border-slate-200 text-slate-800 p-5 rounded-2xl flex items-center justify-between shadow-sm transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="bg-rose-50 p-2 rounded-full text-rose-500">
          <Heart size={18} strokeWidth={2} />
        </div>
        <span className="font-medium text-sm">Pedidos de Oración</span>
      </div>
      <MessageCircle size={18} className="text-slate-400" strokeWidth={1.5} />
    </a>
  </section>
);

const Directory = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section>
      <SectionTitle>Directorio</SectionTitle>
      <div className="space-y-3">
        {churchData.leaders.map((dept, idx) => (
          <div
            key={idx}
            className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm"
          >
            <button
              className="w-full p-5 flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <span className="font-medium text-slate-800 text-sm">
                {dept.department}
              </span>
              {openIndex === idx ? (
                <ChevronUp size={18} className="text-slate-400" />
              ) : (
                <ChevronDown size={18} className="text-slate-400" />
              )}
            </button>

            {openIndex === idx && (
              <div className="p-5 border-t border-slate-50 space-y-4 bg-slate-50/50">
                {dept.members.map((member, mIdx) => {
                  // Preparamos el mensaje de WhatsApp (URL encoded)
                  const whatsappMessage = encodeURIComponent(
                    `Hola ${member.name}`,
                  );
                  const whatsappUrl = `https://wa.me/${member.phone}?text=${whatsappMessage}`;

                  return (
                    <div
                      key={mIdx}
                      className="flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-slate-900 text-sm">
                          {member.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 font-light">
                          {member.role}
                        </p>
                      </div>

                      {/* Lógica Condicional: Solo si existe member.phone se muestra el botón */}
                      {member.phone && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-green-300 hover:text-green-600 text-slate-600 flex items-center justify-center transition-colors shrink-0 shadow-sm"
                        >
                          {/* Puedes usar el icono de Phone o uno de MessageCircle/WhatsApp */}
                          <Phone size={16} strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const Gallery = () => (
  <section>
    <SectionTitle>Fotos de la Iglesia</SectionTitle>
    <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory hide-scrollbar -mx-6 px-6">
      {churchData.gallery.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`Galería ${idx + 1}`}
          className="w-64 h-40 object-cover rounded-2xl snap-center shrink-0 shadow-sm border border-slate-100"
          referrerPolicy="no-referrer"
        />
      ))}
    </div>
  </section>
);

const Location = () => (
  <section>
    <SectionTitle>Ubicación</SectionTitle>
    <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-100 h-48 bg-slate-50 relative">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d956.3995133812526!2d-68.10504349838152!3d-16.49587818624084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915f21007a48bbcf%3A0x50be972133bb8af6!2sIglesia%20Adventista%20del%20S%C3%A9ptimo%20Dia%20Pampahasi!5e0!3m2!1ses-419!2sbo!4v1773365490506!5m2!1ses-419!2sbo"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        className="absolute inset-0 grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
      ></iframe>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-12 sm:py-12">
      <div className="max-w-md mx-auto bg-slate-50 min-h-screen sm:min-h-0 sm:rounded-[2.5rem] sm:shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:border sm:border-slate-100 overflow-hidden relative">
        <Header />
        <CTA />
        <div className="px-6 pb-12 space-y-8">
          <SocialMedia />
          <Schedules />
          <Ministries />
          <Resources />
          <Sports />
          <PrayerRequests />
          <Directory />
          <Gallery />
          <Location />
        </div>
      </div>
    </div>
  );
}
