import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  /** id aplicado ao <h2>, para `aria-labelledby` na seção. */
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("eyebrow", tone === "dark" ? "text-sage-600" : "text-sage-200")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "font-display mt-5 text-[2.375rem] sm:text-5xl lg:text-[3.5rem]",
          tone === "dark" ? "text-ink" : "text-cream",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-stone" : "text-sage-100",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
