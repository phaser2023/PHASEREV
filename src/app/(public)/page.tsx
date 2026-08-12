import { HomePageContent } from "@/sections/home/home-page-content";
import "@/app/home-page.css";

export default function HomePage() {
  return (
    <div className="home-page relative min-h-screen">
      <div className="home-grain" aria-hidden />
      <div className="relative z-[1]">
        <HomePageContent />
      </div>
    </div>
  );
}
