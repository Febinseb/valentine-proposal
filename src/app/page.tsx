"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import PhotoPairGame from "../components/PhotoPairGame";
import ValentinesProposal from "@/components/ValentinesProposal";
import TextFooter from "@/components/TextFooter";
import OrientationGuard from "@/components/OrientationGuard";

const ANIM_DURATION = 2;

export default function Home() {
  const [showValentinesProposal, setShowValentinesProposal] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const hasTriggeredRef = useRef(false);

 const unlockProposal = () => {
  setShowValentinesProposal(true);
};


  // 🔐 Secret Word Unlock: type "forever"
  useEffect(() => {
    let typed = "";

    const handleKeyPress = (e: KeyboardEvent) => {
      typed += e.key.toLowerCase();

      if (typed.length > 20) {
        typed = typed.slice(-20);
      }

      if (typed.includes("forever")) {
        unlockProposal();
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <OrientationGuard>
  <main className="relative flex items-center justify-center min-h-screen bg-black overflow-hidden">

    <motion.div
      key={showValentinesProposal ? "proposal" : "game"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: ANIM_DURATION }}
      className="w-full flex justify-center"
    >
      {showValentinesProposal ? (
        <ValentinesProposal />
      ) : (
        <>
          <PhotoPairGame handleShowProposal={unlockProposal} />
          <div className="mt-4 md:mt-0">
            <TextFooter />
          </div>
        </>
      )}
    </motion.div>

  </main>
</OrientationGuard>

  );
}
