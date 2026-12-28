import { cva, type VariantProps } from "class-variance-authority";
import * as Slot from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full",
    "text-[0.6875rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-gentle",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-sage-700 text-cream shadow-soft hover:bg-sage-800 hover:shadow-lift",
        outline:
          "border border-sage-700/30 bg-transparent text-sage-800 hover:border-sage-700 hover:bg-sage-700 hover:text-cream",
        light: "bg-cream text-sage-800 shadow-soft hover:bg-white hover:shadow-lift",
        ghost: "text-sage-800 hover:bg-sage-100",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-10 px-5",
        lg: "h-14 px-9 text-xs",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
