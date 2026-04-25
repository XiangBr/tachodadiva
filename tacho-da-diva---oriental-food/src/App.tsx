import { motion } from "motion/react";
import { MessageCircle, ShoppingBag, MapPin, Clock, Instagram, ChevronDown } from "lucide-react";
import { useRef, type Key } from "react";

const IFOOD_URL = "https://www.ifood.com.br/delivery/paranagua-pr/tacho-da-diva-divas-delivery-centro-historico/e0349d6d-4a2c-49cc-ba57-622e9c0dca3a";
const WHATSAPP_URL = "https://wa.me/5541984487058";

const DISHES = [
  {
    id: 1,
    label: "Carro-chefe",
    title: "Tepanhaky de Frutos do Mar",
    description: "A especialidade da Diva. Camarões, lulas, mexilhões e peixe salteados no tacho com legumes frescos e o tempero secreto de 30 anos.",
    image: "/fotos/8.jpg",
  },
  {
    id: 2,
    label: "Favorito",
    title: "Yakisoba Misto",
    description: "Macarrão selado no tacho com cortes nobres de carne, frango, legumes crocantes e molho encorpado. Consistente, generoso, irresistível.",
    image: "/fotos/9.jpg",
  },
  {
    id: 3,
    label: "Novidade",
    title: "Yakisoba de Camarão",
    description: "Camarões frescos salteados com vegetais ao dente e nosso molho oriental — uma versão mais leve e aromática do clássico.",
    image: "/fotos/10.jpg",
  },
  {
    id: 4,
    label: "Clássico",
    title: "Arroz Colorido (Yakimeshi)",
    description: "Arroz frito soltinho com legumes selecionados, ovo e o tempero da casa. Simples, honesto e cheio de sabor.",
    image: "/fotos/1.jpg",
  },
  {
    id: 5,
    label: "Petisco",
    title: "Camarão Empanado",
    description: "Camarões inteiros empanados na casquinha dourada, crocante por fora e suculento por dentro. Acompanha molho agridoce artesanal.",
    image: "/fotos/3.jpg",
  },
];

export default function App() {
  return (
    <div className="min-h-screen font-sans" style={{ background: "#1C1008", color: "#F5E6C8" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Warm glow blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-15%] right-[-15%] w-[55%] h-[55%] rounded-full blur-[140px]" style={{ background: "#6B1010", opacity: 0.25 }} />
          <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full blur-[120px]" style={{ background: "#C4932A", opacity: 0.12 }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Logo */}
          <div
            className="mb-8 rounded-full shadow-2xl"
            style={{ background: `linear-gradient(135deg, #C4932A, #E8A040, #C4932A)`, padding: 3 }}
          >
            <div
              className="rounded-full overflow-hidden bg-[#1C1008] flex items-center justify-center"
              style={{ width: 224, height: 224 }}
            >
              <img
                src="/logo.png"
                alt="Tacho da Diva Logo"
                className="object-contain"
                style={{ width: "95%", height: "95%" }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                  (e.currentTarget.parentElement as HTMLElement).innerHTML = LogoFallback;
                }}
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-center mb-3 tracking-tight" style={{ color: "#F5E6C8" }}>
            Tacho da{" "}
            <span className="italic" style={{ color: "#C4932A" }}>
              Diva
            </span>
          </h1>

          <p className="text-center mb-2 font-bold uppercase tracking-[0.35em] text-xs md:text-sm" style={{ color: "#C4932A" }}>
            Cozinha Oriental Artesanal
          </p>
          <p className="text-center mb-10 text-xs uppercase tracking-[0.25em]" style={{ color: "#F5E6C8", opacity: 0.5 }}>
            Paranaguá · 30 anos de tradição
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col w-full max-w-xs gap-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={IFOOD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 px-8 rounded-full font-bold text-lg shadow-xl transition-all"
              style={{ background: "#6B1010", color: "#F5E6C8" }}
            >
              <ShoppingBag size={22} />
              Peça pelo iFood
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 px-8 rounded-full font-bold text-lg shadow-lg transition-all border"
              style={{ background: "transparent", color: "#25d366", borderColor: "#25d366" }}
            >
              <MessageCircle size={22} />
              Pedir pelo WhatsApp
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: "#C4932A", opacity: 0.7 }}
        >
          <span className="text-[9px] uppercase tracking-[0.45em] font-bold">Ver Cardápio</span>
          <ChevronDown size={18} />
        </motion.div>
      </section>

      {/* ── INFO BAR ── */}
      <div
        className="border-y py-8 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-24"
        style={{ background: "#F5E6C8", borderColor: "#C4932A33" }}
      >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl" style={{ background: "#6B101015" }}>
            <MapPin size={24} style={{ color: "#6B1010" }} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: "#C4932A" }}>
              Localização
            </p>
            <p className="text-base font-semibold" style={{ color: "#1C1008" }}>
              Paranaguá – PR
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl" style={{ background: "#6B101015" }}>
            <Clock size={24} style={{ color: "#6B1010" }} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: "#C4932A" }}>
              Horário
            </p>
            <p className="text-base font-semibold" style={{ color: "#1C1008" }}>
              Seg a Sáb: 18h às 23h
            </p>
          </div>
        </div>
      </div>

      {/* ── MENU ── */}
      <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto" style={{ color: "#1C1008" }}>
        {/* Section header */}
        <div className="mb-20 text-center md:text-left">
          <p className="text-[10px] uppercase tracking-[0.45em] font-bold mb-3" style={{ color: "#C4932A" }}>
            Nosso Cardápio
          </p>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-5 tracking-tight" style={{ color: "#F5E6C8" }}>
            Nossos{" "}
            <span className="italic" style={{ color: "#C4932A" }}>
              Destaques
            </span>
          </h2>
          <p className="max-w-xl text-base md:text-lg leading-relaxed" style={{ color: "#F5E6C8", opacity: 0.65 }}>
            Pratos preparados com ingredientes selecionados e o toque especial de três décadas de cozinha oriental artesanal.
          </p>
        </div>

        <div className="grid gap-24 md:gap-32">
          {DISHES.map((dish, index) => (
            <DishRow key={dish.id} dish={dish} index={index} />
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-20 px-6 text-center" style={{ background: "#6B1010" }}>
        <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4" style={{ color: "#F5E6C8" }}>
          Pronto para pedir?
        </h3>
        <p className="mb-10 text-sm uppercase tracking-[0.3em]" style={{ color: "#F5E6C8", opacity: 0.7 }}>
          Escolha como prefere receber seu pedido
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href={IFOOD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 py-4 px-8 rounded-full font-bold text-base shadow-xl"
            style={{ background: "#F5E6C8", color: "#6B1010" }}
          >
            <ShoppingBag size={20} />
            iFood
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 py-4 px-8 rounded-full font-bold text-base shadow-lg border"
            style={{ background: "transparent", color: "#F5E6C8", borderColor: "#F5E6C8" }}
          >
            <MessageCircle size={20} />
            WhatsApp
          </motion.a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t py-16 px-6 text-center" style={{ background: "#1C1008", borderColor: "#C4932A33" }}>
        <div className="w-16 h-16 mx-auto mb-6 rounded-full overflow-hidden opacity-60 hover:opacity-100 transition-opacity duration-500" style={{ background: "#C4932A20" }}>
          <img src="/logo.png" alt="Logo" className="w-full h-full object-contain p-2" />
        </div>
        <div className="flex justify-center gap-6 mb-8" style={{ color: "#C4932A", opacity: 0.6 }}>
          <a href="#" className="hover:opacity-100 transition-opacity">
            <Instagram size={24} />
          </a>
          <a href={WHATSAPP_URL} className="hover:opacity-100 transition-opacity">
            <MessageCircle size={24} />
          </a>
        </div>
        <p className="text-sm font-medium mb-1" style={{ color: "#F5E6C8", opacity: 0.5 }}>
          © {new Date().getFullYear()} Tacho da Diva
        </p>
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold" style={{ color: "#C4932A", opacity: 0.4 }}>
          Paranaguá · Litoral Paranaense
        </p>
      </footer>

      {/* ── FLOATING BAR (mobile only) ── */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 md:hidden w-full px-5">
        <div
          className="p-1.5 rounded-full flex gap-2 shadow-2xl"
          style={{ background: "#1C1008E6", backdropFilter: "blur(20px)", border: "1px solid #C4932A33" }}
        >
          <a
            href={IFOOD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-full font-bold text-xs"
            style={{ background: "#6B1010", color: "#F5E6C8" }}
          >
            <ShoppingBag size={16} />
            iFood
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-full font-bold text-xs"
            style={{ background: "#25d366", color: "#fff" }}
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

const LogoFallback = `
  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1C1008;font-family:serif;font-size:3.5rem;font-weight:bold;color:#C4932A;letter-spacing:0.05em;">
    TD
  </div>
`;

function DishRow({ dish, index }: { key?: Key; dish: typeof DISHES[0]; index: number }) {
  const containerRef = useRef(null);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, ease: "easeOut" }}
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-10 md:gap-16 items-center`}
    >
      {/* Image */}
      <div className="w-full md:w-1/2 aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative group">
        <img
          src={dish.image}
          alt={dish.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        {/* Warm overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 rounded-[2rem]"
          style={{ background: "#C4932A" }}
        />
      </div>

      {/* Text */}
      <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
        <span className="font-bold text-[10px] uppercase tracking-[0.45em]" style={{ color: "#C4932A" }}>
          {dish.label}
        </span>
        <h3 className="text-3xl md:text-4xl font-serif font-bold tracking-tight" style={{ color: "#F5E6C8" }}>
          {dish.title}
        </h3>
        <p className="leading-relaxed text-base md:text-lg italic" style={{ color: "#F5E6C8", opacity: 0.7 }}>
          "{dish.description}"
        </p>
        <div className="pt-3 flex justify-center md:justify-start">
          <motion.a
            whileHover={{ x: 6 }}
            href={IFOOD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold flex items-center gap-2 text-sm transition-colors"
            style={{ color: "#C4932A" }}
          >
            Peça agora <ChevronDown size={18} className="-rotate-90" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
