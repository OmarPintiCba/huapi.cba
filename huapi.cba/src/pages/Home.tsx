import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Droplet, 
  Phone, 
  Instagram, 
  Mail, 
  Truck, 
  ShieldCheck, 
  HeartHandshake, 
  MessageCircle,
  ChevronRight,
  Building2,
  Home as HomeIcon,
  Store
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5493513294606?text=Hola%20Huapi!%20Quisiera%20hacer%20un%20pedido.";

const PRODUCTS = [
  {
    id: 1,
    title: "Bidón 20 Litros",
    subtitle: "Rendimiento y pureza",
    description: "Agua purificada del 20L: hidratación saludable, calidad garantizada y envases reutilizables.",
    image: "https://placehold.co/600x400/1e40af/ffffff?text=Bidon+20L",
    badge: "Más Popular",
    color: "from-blue-900 to-slate-900"
  },
  {
    id: 2,
    title: "Bidón 10 Litros",
    subtitle: "Práctico y liviano",
    description: "Excelente opción para hogares y espacios reducidos. Fácil de manipular con la calidad y pureza que nos caracteriza.",
    image: "https://placehold.co/600x400/1e40af/ffffff?text=Bidon+10L",
    badge: "Hogares",
    color: "from-slate-900 to-blue-950"
  },
  {
    id: 3,
    title: "Descartable 6 Lts.",
    subtitle: "Llevalo donde quieras",
    description: "Perfecto para viajes, eventos. Envase descartable con manija ergonómica para tu mayor comodidad (solo a pedido y por cantidad, ideal para vender en kioscos y mini mercados).",
    image: "https://placehold.co/600x400/1e40af/ffffff?text=Descartable+6L",
    badge: "Para Llevar",
    color: "from-blue-950 to-slate-900"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#edebe4] border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center">
              <img src="/Huapi.jpg" alt="Huapi Logo" className="h-12 w-40 md:h-16 md:w-56 object-contain object-left rounded-xl" />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Inicio</a>
              <a href="#diferencia" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Por qué Huapi</a>
              <a href="#productos" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Productos</a>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/deposito"
                className="hidden md:flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <Store className="w-4 h-4" />
                Depósito
              </Link>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Pedir Ahora</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-20 h-[90vh] min-h-[650px] overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=2070&auto=format&fit=crop" alt="Fondo Huapi" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Differentiators Section */}
      <section id="diferencia" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-3">Qué nos diferencia</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Comprometidos con tu bienestar
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <ShieldCheck className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">Máxima Pureza</h4>
              <p className="text-slate-600 leading-relaxed">
                Nuestro riguroso proceso de embotellado y purificación hace posible que el agua llegue intacta y libre de impurezas hasta tus manos.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <Truck className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">Mejor Servicio</h4>
              <p className="text-slate-600 leading-relaxed">
                Entregas rápidas y <strong>sin cargo</strong> en la ciudad de Córdoba. Nos adaptamos a tus horarios para que nunca te falte agua.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <HeartHandshake className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">Atención Personalizada</h4>
              <p className="text-slate-600 leading-relaxed">
                Trato directo y humano. Respondemos tus consultas al instante por WhatsApp y cuidamos cada detalle de tu experiencia.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-3">Catálogo</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Nuestros Productos</h3>
            <p className="text-lg text-slate-600">Opciones pensadas para cada necesidad, compatibles con dispensers frío/calor o canillas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 group flex flex-col"
              >
                <div className="h-64 bg-slate-100 relative overflow-hidden">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=600&auto=format'; }} />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-3">{product.title}</h3>
                  <p className="text-slate-600 mb-8 flex-grow">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,25 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">¿Te quedaste sin agua?</h2>
          <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto font-medium">Haces tu pedido o coordinamos una entrega semanal asegurando un suministro continuo.</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-white text-blue-600 hover:bg-slate-50 px-10 py-5 rounded-full text-xl font-extrabold transition-all shadow-2xl hover:shadow-white/20 hover:-translate-y-1"
          >
            <MessageCircle className="w-7 h-7" />
            Contactar por WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-slate-950 text-slate-300 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-blue-600 p-2 rounded-xl">
                  <Droplet className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">HUAPI</span>
              </div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contacto Directo</h4>
              <ul className="space-y-4">
                <li>
                  <a href="tel:0351153294606" className="flex items-center gap-3 hover:text-white transition-colors font-medium">
                    <div className="bg-slate-800 p-2 rounded-lg"><Phone className="w-4 h-4 text-blue-400" /></div>
                    (0351) 153294606
                  </a>
                </li>
                <li>
                  <a href="mailto:inf.huapi@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors font-medium">
                    <div className="bg-slate-800 p-2 rounded-lg"><Mail className="w-4 h-4 text-blue-400" /></div>
                    inf.huapi@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com/huapi.cba" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors font-medium">
                    <div className="bg-slate-800 p-2 rounded-lg"><Instagram className="w-4 h-4 text-blue-400" /></div>
                    @huapi.cba
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navegación</h4>
              <ul className="space-y-3 font-medium">
                <li><a href="#inicio" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4" /> Inicio</a></li>
                <li><a href="#diferencia" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4" /> Por qué elegirnos</a></li>
                <li><a href="#productos" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4" /> Productos</a></li>
                <li><Link to="/deposito" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4" /> Depósito / Tienda</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500 font-medium">
              © {new Date().getFullYear()} Huapi Agua de Mesa. Todos los derechos reservados.
            </p>
            <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Entregando hoy en Córdoba, Argentina
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
