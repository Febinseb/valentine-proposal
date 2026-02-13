"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Fireworks from "@fireworks-js/react";
import Image from "next/image";
import localFont from "next/font/local";

// ✅ CUSTOM FONTS
const tropicalAvenue = localFont({
  src: "../fonts/TropicalAvenue.ttf",
  display: "swap",
});

const australiaCustom = localFont({
  src: "../fonts/AustraliaCustom.ttf",
  display: "swap",
});

const astonScript = localFont({
  src: "../fonts/AstonScript.ttf",
  display: "swap",
});

const images = Array.from({ length: 36 }, (_, i) => `/game-photos/${i + 1}.avif`);

export default function ValentinesProposal() {
  const [step, setStep] = useState(0);
  const [position, setPosition] = useState<{ top: string; left: string } | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getRandomPosition = () => {
    const randomTop = Math.random() * 80;
    const randomLeft = Math.random() * 80;
    return { top: `${randomTop}%`, left: `${randomLeft}%` };
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked by browser");
      });
    }
  }, []);

  useEffect(() => {
    if (step < 2) {
      const timer = setTimeout(() => {
        setStep((prev) => prev + 1);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleYesClick = () => {
    setShowFireworks(true);
    setStep(4);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center bg-black text-white overflow-hidden">

      <audio ref={audioRef} src="/music/proposal.mp3" />

      <AnimatePresence mode="wait">

        {/* STEP 0 */}
        {step === 0 && (
          <motion.h2
            key="step-0"
            className={`text-4xl ${tropicalAvenue.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Congratulations! You have completed the game.
          </motion.h2>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <motion.h2
            key="step-1"
            className={`text-4xl ${tropicalAvenue.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            I have a surprise for you!
          </motion.h2>
        )}

        {/* STEP 2 — LETTER */}
        {step === 2 && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-[#fdf6e3] text-black p-8 md:p-12 rounded-2xl shadow-2xl max-w-2xl relative z-10"
          >
            <div className="absolute inset-0 bg-[url('/paper-texture.jpg')] opacity-10 rounded-2xl pointer-events-none"></div>

            <h2 className={`text-3xl mb-6 ${tropicalAvenue.className}`}>
              My Love,
            </h2>

            <p className={`text-2xl mb-6 ${astonScript.className}`}>
              From the moment you walked into my life,
              everything became softer, warmer, brighter.

              You are the calm in my chaos,
              the smile in my mornings,
              and the peace in my nights.

              Every memory with you feels like
              a page in the most beautiful story ever written.

              And I want to keep writing it…
              with you. 💌
            </p>

            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 bg-pink-500 text-white rounded-xl hover:scale-105 transition"
              >
                Next ❤️
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3 — PROPOSAL */}
        {step === 3 && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-full h-full flex flex-col items-center justify-center z-10"
          >
            <div className="fixed inset-0 grid grid-cols-6 opacity-10 pointer-events-none -z-10">
              {images.map((src, index) => (
                <div key={index} className="relative">
                  <Image
                    src={src}
                    alt={`Memory ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <h2 className={`text-5xl mb-8 ${tropicalAvenue.className}`}>
              Will you be my Valentine?
            </h2>

            <Image
              src="/sad_hamster.png"
              alt="Sad Hamster"
              width={200}
              height={200}
            />

            <div className="flex space-x-4 mt-10">
              <button
                className="px-6 py-2 text-lg text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl hover:scale-105 transition shadow-lg"
                onClick={handleYesClick}
              >
                Yes, I will! 🥰
              </button>

              <button
                className="px-6 py-2 text-lg text-white bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl hover:scale-95 transition shadow-lg"
                style={
                  position
                    ? {
                        position: "absolute",
                        top: position.top,
                        left: position.left,
                      }
                    : {}
                }
                onMouseEnter={() => setPosition(getRandomPosition())}
                onClick={() => setPosition(getRandomPosition())}
              >
                No, I won&apos;t 😢
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4 — FINAL */}
{step === 4 && (
  <motion.div
    key="final"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className={`relative w-full h-full flex flex-col items-center justify-center ${tropicalAvenue.className}`}
  >

    {/* 🔥 FULL SCREEN BACKDROP */}
    <div className="fixed inset-0 grid grid-cols-6 opacity-10 pointer-events-none -z-10">
      {images.map((src, index) => (
        <div key={index} className="relative">
          <Image
            src={src}
            alt={`Memory ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>

    YAYYYY, I love you sososososo much!💕

    <p className="text-sm mt-4">
      hehehhe
    </p>

    <Image
      src="/hamster_jumping.gif"
      alt="Hamster Feliz"
      width={200}
      height={200}
      unoptimized
    />
  </motion.div>
)}


      </AnimatePresence>

      {showFireworks && (
  <div className="fixed inset-0 z-[999] pointer-events-none">
    <Fireworks
      options={{ autoresize: true }}
      style={{ width: "100vw", height: "100vh" }}
    />
  </div>
)}

    </div>
  );
}
