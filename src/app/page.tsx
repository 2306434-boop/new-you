import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import BreathingExercise from "@/components/BreathingExercise";
import MoodTracker from "@/components/MoodTracker";
import Journal from "@/components/Journal";
import Resources from "@/components/Resources";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050a14]">
      <Navbar />
      <Hero />
      <Features />
      <BreathingExercise />
      <MoodTracker />
      <Journal />
      <Resources />
      <Footer />
    </main>
  );
}
