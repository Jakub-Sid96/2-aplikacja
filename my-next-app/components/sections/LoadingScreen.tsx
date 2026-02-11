"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ForestPattern from "../ui/ForestPattern";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const slideTimer = setTimeout(() => {
      setSlideUp(true);
    }, 3000);

    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 3800);

    return () => {
      clearTimeout(slideTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] ${slideUp ? "animate-[splash-slide-up_0.8s_cubic-bezier(0.76,0,0.24,1)_forwards]" : ""}`}
    >
      <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-forest to-forest-deep">
        <span className="flex items-center gap-3 font-display text-2xl text-on-dark tracking-tight animate-[splash-logo-in_0.8s_ease-out_forwards,splash-logo-glow_1.5s_ease-in-out_1s_3,splash-logo-anticipate_0.3s_ease-in-out_2.5s_forwards]">
          <Image src="/Logo-restaurant.png" alt="SushiMaster logo" width={56} height={56} className="h-14 w-14 object-contain" />
          SushiMaster
        </span>
        <ForestPattern />
      </div>
    </div>
  );
}
