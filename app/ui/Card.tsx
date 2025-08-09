import { twMerge } from "tailwind-merge";

export default function Card({
  children,
  variant,
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const classes = twMerge(
    "p-8 rounded-3xl overflow-hidden w-full",
    variant === "secondary" ? "bg-secondary text-neutral-900" : "bg-primary",
    className
  );
  return <div className={classes}>{children}</div>;
}
