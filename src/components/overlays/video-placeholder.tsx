import { cn } from "@/lib/utils";
import { LoopingVideo } from "@/components/media/looping-video";

interface VideoPlaceholderProps {
  label?: string;
  aspectRatio?: "video" | "square" | "wide";
  className?: string;
}

const aspects = {
  video: "aspect-[16/10]",
  square: "aspect-square",
  wide: "aspect-[21/9]",
};

export function VideoPlaceholder({
  label = "Video preview",
  aspectRatio = "video",
  className,
}: VideoPlaceholderProps) {
  return (
    <div
      className={cn("relative overflow-hidden bg-black", aspects[aspectRatio], className)}
    >
      <LoopingVideo className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <p className="absolute inset-x-0 bottom-0 p-4 text-sm text-text-secondary">{label}</p>
    </div>
  );
}
