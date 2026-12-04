export default function PageSurface({ children, className = "" }) {
  return (
    <div
     className={`relative w-full min-h-screen max-w-none overflow-hidden bg-gradient-to-b from-[var(--surface-top)] to-[var(--surface-bottom)] text-[var(--ink)] ${className}`}
    >
      {children}
    </div>
  );
}
