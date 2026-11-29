interface GoldDividerProps {
  className?: string;
  align?: "left" | "center";
}

export function GoldDivider({
  className = "",
  align = "left",
}: GoldDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-16 bg-[#C6A15B] ${
        align === "center" ? "mx-auto" : ""
      } ${className}`}
    />
  );
}
