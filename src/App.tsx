/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Zap, Beer, Home, Clock, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "La Tesis", href: "#tesis" },
    { name: "Evidencia", href: "#evidencia" },
    { name: "El Rigor", href: "#metodo" },
  ];

  return (
    <div className="min-h-screen dot-pattern selection:bg-amber-500 selection:text-black">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <span className="text-white font-bold text-lg tracking-tighter">
          DANIEL QUIROZ <span className="text-amber-500">/</span> ESTRATEGIA
        </span>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-white items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-amber-500 transition-colors">
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/522441227022"
            className="bg-amber-500 text-black px-4 py-2 rounded-full hover:bg-amber-400 transition-all"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center gap-8 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-2xl font-bold text-white hover:text-amber-500"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/522441227022"
            className="bg-amber-500 text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest"
            onClick={() => setIsMenuOpen(false)}
          >
            WhatsApp
          </a>
        </motion.div>
      )}

      <main className="max-w-screen-xl mx-auto px-6">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block w-fit px-3 py-1 border border-amber-500/30 text-amber-500 text-[10px] font-bold uppercase tracking-widest rounded-full mb-8"
          >
            Visibilidad • Estrategia • Conversión
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-title text-[12vw] md:text-[9vw] font-extrabold text-white mb-8"
          >
            DOMINA EL <span className="reveal-text italic text-amber-500">SCROLL</span>.<br />
            GANA EL <span className="reveal-text">MERCADO</span>.
          </motion.h1>

          <div className="grid md:grid-cols-12 gap-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="md:col-start-7 md:col-span-5"
            >
              <p className="text-xl md:text-2xl text-zinc-400 mb-8 leading-tight">
                Si no te ven, no existes. Pero si te ven y no te compran, eres solo entretenimiento.
              </p>
              <p className="text-sm font-semibold text-zinc-600">
                Diseño contenido que la gente <span className="text-white">quiere compartir</span> y sistemas que la gente <span className="text-white">necesita comprar</span>.
              </p>
            </motion.div>
          </div>
        </section>

        {/* The Thesis Section */}
        <section id="tesis" className="py-32 section-border">
          <div className="grid md:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white text-3xl font-bold mb-12 tracking-tight">El "Like" es el inicio, no el final.</h2>
              <p className="mb-6 text-lg">
                Muchos estrategas desprecian los likes porque no saben convertirlos. Yo los uso como el primer paso de un sistema de persuasión.
              </p>
              <p className="text-zinc-500">
                Entiendo que la atención es la moneda más cara del siglo XXI. Mi trabajo es capturarla con contenido audaz y retenerla con un producto irresistible. No elegimos entre alcance o ventas; exigimos ambos.
              </p>
            </motion.div>
            
            <div className="space-y-8">
              {[
                {
                  id: "01",
                  title: "Contenido con Estatus",
                  desc: "La gente da \"like\" a lo que les hace ver bien. Creamos contenido que otorga estatus a tu cliente y autoridad a tu marca."
                },
                {
                  id: "02",
                  title: "Fricción Estratégica",
                  desc: "Atraemos a muchos, filtramos a los mejores. El marketing que atrae a todos es marketing que te hace perder el tiempo."
                }
              ].map((thesis, idx) => (
                <motion.div
                  key={thesis.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="p-8 border border-zinc-800 rounded-2xl card-hover transition-all group"
                >
                  <span className="text-xs font-bold text-amber-500 mb-4 block italic tracking-widest">TESIS {thesis.id}</span>
                  <h3 className="text-white text-xl font-bold mb-2 group-hover:text-amber-500 transition-colors">{thesis.title}</h3>
                  <p className="text-sm">{thesis.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Evidencia Section */}
        <section id="evidencia" className="py-32 section-border">
          <h2 className="text-white text-4xl font-bold mb-20 tracking-tighter">
            Resultados que se ven <span className="text-zinc-700">(y se cuentan)</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: <Zap className="w-4 h-4" />,
                label: "Astucia Social",
                title: "Hackeando la atención",
                desc: "Creamos contenido viral con propósito. Sin pauta, solo estrategia de identidad y contexto local.",
                result: "+10k Impactos Orgánicos"
              },
              {
                icon: <Beer className="w-4 h-4" />,
                label: "Don Goyo",
                title: "De la pantalla a la mesa",
                desc: "Convertimos el menú en un objeto de deseo social. Si no le toman foto, no es parte del plan.",
                result: "+25% Ticket promedio"
              },
              {
                icon: <Home className="w-4 h-4" />,
                label: "Altos de Atlixco",
                title: "Eliminando el ruido",
                desc: "Filtrado masivo. Usamos el copy para que solo el cliente con capital real levantara la mano.",
                result: "-80% Leads basura"
              },
              {
                icon: <Clock className="w-4 h-4" />,
                label: "Verito",
                title: "Sistemas Silenciosos",
                desc: "Optimización interna. Marketing es también lo que pasa cuando el cliente ya entró por la puerta.",
                result: "Operación optimizada"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, borderLeftWidth: 0 }}
                whileInView={{ opacity: 1, borderLeftWidth: "1px" }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group border-l border-zinc-800 pl-8 py-4 hover:border-amber-500 transition-colors"
              >
                <div className="flex items-center gap-3 text-amber-500 text-xs font-bold uppercase tracking-widest mb-4">
                  {item.icon} {item.label}
                </div>
                <h3 className="text-2xl text-white font-bold mb-4">{item.title}</h3>
                <p className="text-zinc-500 mb-6 text-sm">{item.desc}</p>
                <div className="text-emerald-500 font-bold text-lg">{item.result}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Method Section */}
        <section id="metodo" className="py-32 section-border">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <h2 className="text-6xl md:text-8xl font-extrabold text-white tracking-tighter opacity-10 uppercase">Mecánica</h2>
            <p className="max-w-md text-right text-zinc-400">
              Atención agresiva, conversión científica.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-zinc-900 border border-zinc-900">
            {[
              {
                num: "01",
                title: "Anclaje Cultural",
                desc: "Insertamos tu marca en la conversación diaria. Si la gente habla de ello, nosotros estamos ahí."
              },
              {
                num: "02",
                title: "Psicología de Scroll",
                desc: "Diseñamos el gancho visual y narrativo para que se detengan. Generamos el \"like\" de admiración."
              },
              {
                num: "03",
                title: "Cierre de Sistema",
                desc: "Convertimos ese interés en una transacción. Sin fricción, sin dudas, con rigor."
              }
            ].map((step, idx) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-[#050505] p-12 transition-colors hover:bg-zinc-950"
              >
                <span className="text-4xl text-amber-500 font-light mb-6 block">{step.num}</span>
                <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">{step.title}</h4>
                <p className="text-sm text-zinc-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section id="contacto" className="py-40 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-amber-500/5 rounded-full blur-[120px]"></div>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-10 tracking-tight relative z-10"
          >
            ¿Hablamos de cómo capturar la atención que tu proyecto merece?
          </motion.h2>
          <p className="text-zinc-500 max-w-2xl mx-auto mb-12 text-lg relative z-10">
            Tienes algo valioso entre manos. Mi trabajo es asegurarme de que el mercado lo note y lo valore tanto como tú. Si buscas una estrategia clara, sin rodeos y con resultados, hablemos.
          </p>
          
          <div className="inline-flex flex-col items-center relative z-10">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/522441227022?text=Hola%20Daniel,%20quiero%20mejorar%20la%20estrategia%20de%20mi%20negocio." 
              className="group relative px-12 py-5 bg-amber-500 text-black font-bold text-sm uppercase tracking-widest rounded-full overflow-hidden transition-all hover:pr-16 hover:bg-amber-400"
            >
              <span className="relative z-10">Agendar una charla</span>
              <ArrowRight className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all w-5 h-5" />
            </motion.a>
          </div>
        </section>
      </main>

      <footer className="p-10 border-t border-zinc-900 text-[10px] uppercase tracking-[0.3em] text-zinc-700 flex flex-col md:flex-row justify-between items-center gap-4">
        <span>Daniel Quiroz • Atención & Capital</span>
        <span>© 2026 — Atlixco, México.</span>
      </footer>
    </div>
  );
}
