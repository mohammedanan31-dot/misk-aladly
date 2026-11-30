import Image from "next/image";

/** The logo with a gold light that sweeps across its own shape (the logo image is the mask). */
export function ShiningLogo({ className = "", priority = false, sizes = "320px", alt = "مسك العدلي" }: { className?: string; priority?: boolean; sizes?: string; alt?: string }) {
  return (
    <span className={`logo-shine relative inline-block ${className}`}>
      <Image src="/brand/logo.webp" alt={alt} width={491} height={439} priority={priority} sizes={sizes} className="h-full w-auto" />
    </span>
  );
}
