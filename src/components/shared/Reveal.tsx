import { m } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_GENTLE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em segundos — útil para revelar itens em sequência. */
  delay?: number;
  /** Deslocamento vertical inicial, em pixels. */
  y?: number;
}

/** Revela o conteúdo suavemente quando ele entra na tela. */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE_GENTLE }}
    >
      {children}
    </m.div>
  );
}
