import { ButtonHTMLAttributes, ReactNode } from "react";

interface CtaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * The orange call-to-action button used a few times across the page.
 * Pulled out into its own component so the padding/colour/hover state
 * only has to be tuned in one place.
 */
export default function CtaButton({ children, className = "", ...rest }: CtaButtonProps) {
  return (
    <button
      className={`bg-[#e8784a] hover:bg-[#d9663a] transition-colors text-white text-sm font-medium px-6 py-3 rounded-md w-full sm:w-auto ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
