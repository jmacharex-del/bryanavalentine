import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TarjetaSanValentin() {
  const [started, setStarted] = useState(false);
  const [opened, setOpened] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [countdown, setCountdown] = useState("");
  const [showHearts, setShowHearts] = useState(false);
  const [slowMotion, setSlowMotion] = useState(false);
  const audioRef = useRef(null);
  const yesSoundRef = useRef(null);

  const nombres = "Jleyton ❤️ Mi Amor";

  const mensaje = `Eres la mujer que más amo en esta vida,
me has enseñado a ser un mejor ser humano y aprender a amarte.
Gracias por todos estos momentos tan hermosos.

¿Me darías la oportunidad de ser tu Valentín? 💖`;

  const backgrounds = [
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504198458649-3128b932f49b?q=80&w=1974&auto=format&fit=crop",
  ];

  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(bgInterval);
  }, []);

  useEffect(() => {
    const targetDate = new Date("2026-02-14T00:00:00");
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        setCountdown("💖 Hoy comienza nuestra eternidad 💖");
        clearInterval(interval);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        setCountdown(`${days}d ${hours}h ${minutes}m`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const handleYes = () => {
    setAnswer("si");
    setShowHearts(true);
    setSlowMotion(true);
    if (yesSoundRef.current) {
      yesSoundRef.current.currentTime = 0;
      yesSoundRef.current.play();
    }
    setTimeout(() => {
      setShowHearts(false);
      setSlowMotion(false);
    }, 5000);
  };

  return (
    <div
      className={`min-h-screen text-white overflow-hidden relative ${
        slowMotion ? "animate-pulse" : ""
      }`}
    >
      {/* Fondo dinámico */}
      <motion.div
        key={bgIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 -z-30 bg-center bg-cover"
        style={{ backgroundImage: `url('${backgrounds[bgIndex]}')` }}
      />

      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-pink-900/80 via-rose-800/70 to-purple-900/80 backdrop-blur-sm" />

      {/* Partículas doradas */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-300 rounded-full opacity-70"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 4 + Math.random() * 3, repeat: Infinity }}
        />
      ))}

      {/* Explosión al decir SI */}
      <AnimatePresence>
        {showHearts && (
          <>
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 2 }}
                className="absolute text-4xl"
                style={{ top: "50%", left: "50%" }}
              >
                💖
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {!started && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20">
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="text-4xl md:text-6xl font-bold mb-8 text-pink-400 text-center"
          >
            💖 Nuestra Historia Infinita 💖
          </motion.h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-8 py-4 bg-pink-600 rounded-2xl text-2xl shadow-2xl"
            onClick={() => setStarted(true)}
          >
            Entrar ✨
          </motion.button>
        </div>
      )}

      {started && (
        <div className="flex flex-col items-center p-6 md:p-10 relative z-20 text-center">
          <motion.h2
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-2xl md:text-4xl font-extrabold mb-6"
          >
            {nombres}
          </motion.h2>

          <div className="bg-white/20 backdrop-blur-xl p-6 rounded-3xl shadow-2xl max-w-2xl w-full">
            <button
              className="px-6 py-3 bg-white text-pink-600 rounded-2xl font-bold mb-6"
              onClick={() => setOpened(!opened)}
            >
              {opened ? "Cerrar Carta" : "Abrir Carta"}
            </button>

            {opened && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg md:text-2xl italic whitespace-pre-wrap leading-relaxed"
              >
                {mensaje}
              </motion.div>
            )}
          </div>

          <div className="mt-8">
            <h3 className="text-xl md:text-2xl mb-4 bg-pink-700/50 px-6 py-3 rounded-2xl">
              ¿Aceptas ser mi San Valentín? 💕
            </h3>
            <div className="flex gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="px-6 py-3 bg-pink-600 rounded-2xl text-xl shadow-xl"
                onClick={handleYes}
              >
                SÍ 💖
              </motion.button>
              <button
                className="px-6 py-3 bg-gray-800 rounded-2xl text-xl"
                onClick={() => setAnswer("no")}
              >
                NO 💔
              </button>
            </div>

            {answer === "si" && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1.2 }}
                className="mt-6 text-2xl text-pink-200"
              >
                💍 Te amaré por siempre 💍
              </motion.div>
            )}
          </div>

          <div className="mt-6 text-xl md:text-2xl text-pink-200 font-bold">
            ⏳ {countdown}
          </div>

          <audio ref={audioRef} loop autoPlay>
            <source
              src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_946f0b2c63.mp3?filename=romantic-background-123566.mp3"
              type="audio/mpeg"
            />
          </audio>

          <audio ref={yesSoundRef}>
            <source
              src="https://cdn.pixabay.com/download/audio/2021/08/04/audio_12b0c7443c.mp3?filename=success-fanfare-trumpets-6185.mp3"
              type="audio/mpeg"
            />
          </audio>
        </div>
      )}
    </div>
  );
}
