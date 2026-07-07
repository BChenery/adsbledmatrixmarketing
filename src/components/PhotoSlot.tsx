import Reveal from "@/components/Reveal";

type PhotoSlotProps = {
  variant: "front" | "wall";
};

export default function PhotoSlot({ variant }: PhotoSlotProps) {
  if (variant === "front") {
    return (
      <Reveal className="photo-slot">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--led-cyan)"
          strokeWidth="1.3"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="12" cy="12" r="3.4" />
          <circle cx="17.5" cy="8.5" r=".8" fill="var(--led-cyan)" />
        </svg>
        <span className="tag">PHOTO 01 &middot; DEVICE FRONT</span>
        <span className="sub">product shoot arriving</span>
      </Reveal>
    );
  }

  return (
    <Reveal className="photo-slot wide">
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--led-cyan)"
        strokeWidth="1.3"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 15l5-4 4 3 4-5 5 6" />
      </svg>
      <span className="tag">PHOTO 02 &middot; ON THE WALL</span>
      <span className="sub">lifestyle shot arriving</span>
    </Reveal>
  );
}
