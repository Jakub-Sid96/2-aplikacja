import Hero from "@/components/sections/Hero";
import PopularItems from "@/components/sections/PopularItems";
import Events from "@/components/sections/Events";
import ReservationCTA from "@/components/sections/ReservationCTA";
import LoadingScreen from "@/components/sections/LoadingScreen";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Hero />
      <PopularItems />
      <Events />
      <ReservationCTA />
    </>
  );
}
