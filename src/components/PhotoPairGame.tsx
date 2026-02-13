"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

// 18 images
const imagesList = [
  "/game-photos/1.avif",
  "/game-photos/2.avif",
  "/game-photos/3.avif",
  "/game-photos/4.avif",
  "/game-photos/5.avif",
  "/game-photos/6.avif",
  "/game-photos/7.avif",
  "/game-photos/8.avif",
  "/game-photos/9.avif",
  "/game-photos/10.avif",
  "/game-photos/11.avif",
  "/game-photos/12.avif",
  "/game-photos/13.avif",
  "/game-photos/14.avif",
  "/game-photos/15.avif",
  "/game-photos/16.avif",
  "/game-photos/17.avif",
  "/game-photos/18.avif",
];

const imagePairs = imagesList.flatMap((image) => [image, image]);

const shuffleArray = (array: string[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const heartLayout = [
  [null, null, 0, 1, null, 2, 3, null, null],
  [null, 4, 5, 6, 7, 8, 9, 10, null],
  [11, 12, 13, 14, 15, 16, 17, 18, 19],
  [null, 20, 21, 22, 23, 24, 25, 26, null],
  [null, null, 27, 28, 29, 30, 31, null, null],
  [null, null, null, 32, 33, 34, null, null, null],
  [null, null, null, null, 35, null, null, null, null],
];

type ValentinesProposalProps = {
  handleShowProposal: () => void;
};

export default function PhotoPairGame({
  handleShowProposal,
}: ValentinesProposalProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [incorrect, setIncorrect] = useState<number[]>([]);
  const [images] = useState(() => shuffleArray([...imagePairs]));

  // 👇 CHEAT STATE
  const [cheatCode, setCheatCode] = useState("");

  const handleClick = async (index: number) => {
    if (selected.length === 2 || matched.includes(index) || selected.includes(index)) return;

    if (selected.length === 1) {
      const firstIndex = selected[0];
      setSelected((prev) => [...prev, index]);

      if (images[firstIndex] === images[index]) {
        setMatched((prev) => [...prev, firstIndex, index]);
        setSelected([]);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIncorrect([firstIndex, index]);
        setTimeout(() => setIncorrect([]), 1000);
        setTimeout(() => setSelected([]), 1000);
      }
    } else {
      setSelected([index]);
    }
  };

  // Win condition
  useEffect(() => {
    if (matched.length === imagePairs.length) {
      handleShowProposal();
    }
  }, [matched, handleShowProposal]);

  // 👇 Cheat code check
  useEffect(() => {
    if (cheatCode === "forever") {
      handleShowProposal();
    }
  }, [cheatCode, handleShowProposal]);

  return (
    <>
      <div className="grid grid-cols-9 gap-1 lg:gap-2 max-w-[95vw] mx-auto place-items-center">
        {heartLayout.flat().map((index, i) =>
          index !== null ? (
            <motion.div
              key={i}
              className="w-[11vh] h-[11vh] lg:w-20 lg:h-20 relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
              onClick={() => handleClick(index)}
              style={{ perspective: "1000px" }}
            >
              {!selected.includes(index) && !matched.includes(index) && (
                <motion.div
                  className="w-full h-full bg-gray-300 rounded-sm lg:rounded-md absolute z-10"
                  initial={{ rotateY: 0 }}
                  animate={{
                    rotateY:
                      selected.includes(index) || matched.includes(index)
                        ? 180
                        : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  style={{ backfaceVisibility: "hidden" }}
                />
              )}

              {(selected.includes(index) || matched.includes(index)) && (
                <motion.div
                  className="w-full h-full absolute"
                  initial={{ rotateY: -180 }}
                  animate={{ rotateY: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Image
                    src={images[index]}
                    alt={`Image ${index + 1}`}
                    fill
                    className="rounded-sm lg:rounded-md object-cover"
                  />
                </motion.div>
              )}

              {incorrect.includes(index) && (
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: [1, 1.1, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-full h-full bg-red-500 rounded-sm lg:rounded-md"></div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <div key={i} className="w-[11vh] h-[11vh] lg:w-20 lg:h-20" />
          ),
        )}
      </div>

      {/* 👇 Hidden Cheat Input */}
      <div className="fixed bottom-4 right-4 opacity-20 hover:opacity-100 transition">
        <input
          type="password"
          placeholder="secret..."
          value={cheatCode}
          onChange={(e) => setCheatCode(e.target.value)}
          className="px-2 py-1 text-xs rounded-md border border-gray-300"
        />
      </div>
    </>
  );
}
