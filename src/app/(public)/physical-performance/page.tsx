import { PhysicalMarketingContent } from "@/sections/physical/physical-marketing-content";
import "@/app/physical-page.css";

export default function PhysicalPerformancePage() {
  return (
    <div className="physical-page relative min-h-screen">
      <div className="phys-grain" aria-hidden />
      <div className="relative z-[1]">
        <PhysicalMarketingContent />
      </div>
    </div>
  );
}
