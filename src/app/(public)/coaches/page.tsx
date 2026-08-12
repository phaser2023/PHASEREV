import { CoachesPageContent } from "@/sections/coaches/coaches-page-content";
import "@/app/coaches-page.css";

export default function CoachesPage() {
  return (
    <div className="coaches-page relative min-h-screen">
      <div className="coach-grain" aria-hidden />
      <div className="relative z-[1]">
        <CoachesPageContent />
      </div>
    </div>
  );
}
