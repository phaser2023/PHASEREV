import { cn } from "@/lib/utils";
import { LoopingVideo } from "@/components/media/looping-video";

interface CinematicMediaPlaceholderProps {
  label: string;
  sublabel?: string;
  className?: string;
  aspectRatio?: "video" | "portrait" | "square";
}

const aspects = {
  video: "aspect-[16/10]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

export function CinematicMediaPlaceholder({
  label,
  sublabel,
  className,
  aspectRatio = "video",
}: CinematicMediaPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-black",
        aspects[aspectRatio],
        className,
      )}
    >
      <LoopingVideo className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] text-text-muted uppercase">
          Preview
        </p>
        <p className="mt-1 text-base font-medium text-text-primary">{label}</p>
        {sublabel && (
          <p className="mt-0.5 text-sm text-text-secondary">{sublabel}</p>
        )}
      </div>
    </div>
  );
}
