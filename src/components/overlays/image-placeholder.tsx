import { cn } from "@/lib/utils";
import { LoopingVideo } from "@/components/media/looping-video";

interface ImagePlaceholderProps {
  label?: string;
  aspectRatio?: "video" | "square" | "portrait";
  className?: string;
}

const aspects = {
  video: "aspect-[16/10]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

export function ImagePlaceholder({
  label,
  aspectRatio = "square",
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn("relative overflow-hidden bg-black", aspects[aspectRatio], className)}
    >
      <LoopingVideo className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      {label && <p className="absolute inset-x-0 bottom-0 p-4 text-xs text-text-muted">{label}</p>}
    </div>
  );
}
