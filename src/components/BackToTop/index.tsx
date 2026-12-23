"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui";

export function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  const handleScroll = useCallback(() => {
    setShow(window.scrollY > 480);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  function scrollToTop() {
    document
      .querySelector<HTMLElement>("#main")
      ?.focus({ preventScroll: true });
    window.scrollTo({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      top: 0,
    });
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="fixed right-5 bottom-5 z-30"
          exit={{ opacity: 0, y: 12 }}
          initial={{ opacity: 0, y: 12 }}
        >
          <Button
            aria-label={label}
            className="shadow-glow rounded-full"
            onClick={scrollToTop}
            size="icon"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
