import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** `light` para uso sobre fundos escuros. */
  tone?: "dark" | "light";
}

/**
 * Logotipo tipográfico. Para usar o arquivo oficial da marca, substitua
 * o conteúdo deste componente por uma <img> ou <svg>.
 */
export function Logo({ className, tone = "dark" }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-[0.3em] font-serif text-[1.625rem] leading-none font-semibold tracking-tight",
        tone === "dark" ? "text-sage-800" : "text-cream",
        className,
      )}
      aria-label={siteConfig.name}
    >
      <span aria-hidden>Mimos</span>
      <span
        aria-hidden
        className={cn("text-[0.8em] italic", tone === "dark" ? "text-sage-500" : "text-sage-300")}
      >
        de
      </span>
      <span aria-hidden>Nati</span>
    </span>
  );
}
