import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

const variants = {
  primary:
    "bg-accent-solid text-on-accent hover:bg-accent-hover hover:shadow-[0_16px_40px_-14px_rgba(255,79,61,0.7)]",
  secondary:
    "border border-line bg-wash text-cream hover:border-accent/40 hover:bg-wash-strong",
};

const LinkButton = ({
  text = "Button",
  link = "/",
  isDownload = false,
  variant = "primary",
  className = "",
}) => {
  const isExternal = link.startsWith("http");

  return (
    <Link
      href={link}
      target={isExternal ? "_blank" : "_self"}
      rel={isExternal ? "noopener noreferrer" : undefined}
      download={isDownload || undefined}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
        variants[variant] ?? variants.primary
      } ${className}`}
    >
      <span>{text}</span>
      {isDownload ? (
        <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
      ) : (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </Link>
  );
};

export default LinkButton;
