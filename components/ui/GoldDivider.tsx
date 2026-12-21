export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden
    >
      <span className="h-px w-16 bg-gold/60 sm:w-24" />
      <span className="text-gold">◇</span>
      <span className="h-px w-16 bg-gold/60 sm:w-24" />
    </div>
  );
}