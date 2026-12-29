import Image from "next/image";

type MandalaSideArtProps = {
  side: "left" | "right";
  className?: string;
};

export function MandalaSideArt({ side, className = "" }: MandalaSideArtProps) {
  const isLeft = side === "left";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 z-0 w-16 overflow-hidden opacity-[0.22] sm:w-24 sm:opacity-[0.2] lg:w-28 lg:opacity-[0.18] ${
        isLeft ? "left-0" : "right-0"
      } ${className}`}
    >
      <div
        className={`absolute top-1/2 left-1/2 h-[min(100vh,760px)] w-[min(88vh,600px)] max-w-none -translate-x-1/2 -translate-y-1/2 ${
          isLeft ? "rotate-90" : "-rotate-90 -scale-x-100"
        }`}
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/mandala-gold.png"
            alt=""
            fill
            sizes="600px"
            className="object-contain object-center"
          />
        </div>
      </div>
    </div>
  );
}