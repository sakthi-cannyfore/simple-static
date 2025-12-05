import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function App() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Multiple depth parallax
  const slow = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const medium = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const ultraFast = useTransform(scrollYProgress, [0, 1], [0, -550]);

  // Extra motion effects
  const rotate = useTransform(scrollYProgress, [0, 1], ["0deg", "8deg"]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  return (
    <div ref={ref} className="bg-white text-gray-900">
      {/* ================================================
          HERO SECTION — MULTI-LAYER PARALLAX + ZOOM
      ================================================= */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center bg-black">
        {/* BACKGROUND CLOUDS */}
        <motion.img
          src="https://picsum.photos/seed/bg1/1600/900"
          className="absolute w-full h-full object-cover opacity-70"
          style={{ y: slow, scale }}
        />

        {/* MID LAYER */}
        <motion.img
          src="https://picsum.photos/seed/bg2/1600/900"
          className="absolute w-full h-full object-cover mix-blend-overlay opacity-60"
          style={{ y: medium, x: xLeft }}
        />

        {/* FAST LAYER */}
        <motion.img
          src="https://picsum.photos/seed/bg3/1600/900"
          className="absolute w-full h-full object-cover opacity-50"
          style={{ y: fast, rotate }}
        />

        {/* ULTRA FAST FOREGROUND */}
        <motion.img
          src="https://picsum.photos/seed/fg/1600/900"
          className="absolute w-full h-full object-cover opacity-40"
          style={{ y: ultraFast, x: xRight }}
        />

        {/* FLOATING ELEMENTS */}
        <motion.div
          animate={{ y: [-20, 20, -20] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 text-white text-6xl opacity-30"
        >
          ✦
        </motion.div>

        <motion.div
          animate={{ y: [20, -20, 20] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 right-20 text-white text-6xl opacity-30"
        >
          ✤
        </motion.div>

        {/* HERO TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="relative z-20 text-center"
        >
          <motion.h1
            style={{ scale }}
            className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-xl"
          >
            UlTRA MULTI-PARALLAX
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-xl md:text-3xl text-white mt-5 opacity-90"
          >
            Cinematic • Modern • Premium
          </motion.p>
        </motion.div>
      </section>

      {/* ================================================
          ABOUT — Smooth Slide + Parallax Title
      ================================================= */}
      <section className="py-24 px-6 md:px-20 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-5xl font-bold text-center mb-10"
        >
          About Our Project
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.3 }}
          className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed text-center"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
          voluptatibus. Experience ultra-smooth scroll effects with layered
          parallax depth and cinematic animations.
        </motion.p>
      </section>

      {/* ================================================
          PARALLAX BREAK SECTION
      ================================================= */}
      <section className="relative h-[70vh] overflow-hidden">
        <motion.img
          src="https://picsum.photos/seed/break1/1600/1000"
          className="absolute w-full h-full object-cover"
          style={{ y: fast }}
        />
      </section>

      {/* ================================================
          SERVICES — Floating Cards + Entry Fade
      ================================================= */}
      <section className="py-24 px-6 md:px-20 bg-gray-50">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-14"
        >
          Our Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {["Design", "Development", "Branding"].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -12, scale: 1.04 }}
              className="bg-white shadow-xl p-10 rounded-3xl text-center border hover:shadow-2xl transition-all"
            >
              <img
                src={`https://picsum.photos/seed/s${i}/400/300`}
                className="rounded-xl mb-6 w-full"
              />
              <h3 className="text-2xl font-semibold">{service}</h3>
              <p className="text-gray-500 mt-3">
                Ultra-premium service with smooth motion transitions.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================
          FINAL PARALLAX SECTION
      ================================================= */}
      <section className="relative h-[65vh] overflow-hidden">
        <motion.img
          src="https://picsum.photos/seed/final/1600/1000"
          className="absolute w-full h-full object-cover"
          style={{ y: ultraFast, scale }}
        />

        <div className="absolute w-full h-full bg-black/50 flex items-center justify-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="text-6xl md:text-7xl text-white font-bold"
          >
            Cinematic Parallax ✨
          </motion.h2>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-600 bg-white">
        © 2025 Multi-Layer Ultra Parallax — Built in React + Framer Motion
      </footer>
    </div>
  );
}
