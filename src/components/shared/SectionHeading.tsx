import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, centered, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-14", centered && "text-center", className)}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-muted font-medium mb-4">{eyebrow}</p>
      )}
      <h2 className="text-4xl md:text-5xl font-semibold text-black leading-tight">{title}</h2>
      {subtitle && (
        <p className={cn("text-muted text-base leading-relaxed max-w-2xl mt-4", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
